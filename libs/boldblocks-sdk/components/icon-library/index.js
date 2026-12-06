/**
 * External dependencies
 */
import clsx from "clsx";
import { noop } from "lodash";
import styled from "@emotion/styled";

/**
 * WordPress dependencies
 */
import { __, sprintf } from "@wordpress/i18n";
import {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
  memo,
  createPortal,
} from "@wordpress/element";
import {
  Button,
  Modal,
  Flex,
  FlexItem,
  SearchControl,
  Spinner,
} from "@wordpress/components";
import { ENTER } from "@wordpress/keycodes";

/**
 * Internal dependencies
 */
import { sanitizeSlug } from "../../utils";
import { getCachedIconMarkup } from "./cache.js";

// Modal wrapper
const ModalStyled = styled( Modal )`
  // Modal content
  .components-modal__content {
    display: flex;
    flex-direction: column;
    // The focus ring of the search control is an outline that draws
    // outside of the control. Reserve the room of the top of the ring,
    // the content clips the children that overflow the box.
    padding: 6px 20px 20px;
    margin-top: 50px;
    margin-bottom: 0;
    overflow: hidden;

    // The content takes the space of the frame of the modal, the grid
    // inside it scrolls between the header and the actions.
    flex: 1 1 auto;
    min-height: 0;
    max-height: 100%;
  }

  // The editor wraps the children of the modal in a container, the box
  // of the library inside it takes the height of the content.
  .components-modal__children-container {
    display: contents;
  }

  // The box of the library below the header of the editor, it takes the
  // height of the content and passes it to the grid.
  .icon-library-content {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  // The spinner takes the space of the grid while the icons of the
  // library load, the actions stay at the bottom of the modal.
  .icon-library-loading {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  // The host of the grid of the icons takes the space between the
  // header of the editor and the actions.
  .icon-library-host {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  // The element of the portal of the grid is detached while the modal
  // is closed, it passes the height of the host to the wrapper.
  .icon-library-grid {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  // Modal header
  .components-modal__header {
    height: 50px;
    padding: 0 20px;
  }

  // The focus ring of the search control is an outline, it draws outside
  // of the control and the wrapper of the library must not clip it.
  .icon-library-wrapper {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: visible;
    content-visibility: hidden;

    &.is-loading,
    &.show-library {
      content-visibility: visible;
    }
  }

  .icon-filter {
    flex: 0 0 auto;
    flex-wrap: nowrap;
    align-items: flex-start;
    justify-content: flex-start;
    margin-bottom: 20px;

    &__search {
      min-width: 220px;
    }

    .keywords {
      display: flex;
      flex-wrap: wrap;
      margin: 0;
      font-size: 14px;

      > li {
        margin: 0;
      }

      .keyword-label {
        font-weight: 500;
      }

      span {
        display: block;
        padding: 3px 5px;
      }

      .keyword:not( .is-selected ) {
        color: var( --wp-admin-theme-color, #007cba );
        cursor: pointer;
      }

      .is-selected {
        font-weight: 500;
        pointer-events: none;
      }
    }

    @media ( max-width: 781px ) {
      flex-wrap: wrap;

      &__search {
        width: 100%;
      }

      &__keywords {
        margin-top: 8px;
        margin-left: 0 !important;
      }
    }
  }

  // The search control of the editor is styled with the cache of the
  // iframe of the canvas, the modal is rendered into the document of the
  // editor and the classes of the cache do not apply to it. The layout of
  // the control is repeated here, it keeps the layout of the editor on
  // every version of WordPress.
  .components-search-control {
    width: 100%;

    > * {
      margin-bottom: 0;
    }

    .components-input-control__container {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
      height: 40px;
      background: #fff;
      border-radius: 2px;
    }

    // The prefix and the suffix stretch with the height of the control
    // and center the icons. The line box of the wrappers of WordPress
    // 7.1 is taller than the icons, it draws them above the center.
    .components-input-control__prefix,
    .components-input-control__suffix {
      display: flex;
      flex: 0 0 auto;
      align-items: center;
      align-self: stretch;
      justify-content: center;
    }

    .components-input-control__prefix {
      pointer-events: none;
    }

    // WordPress 7.2 pads the wrappers of the icons by 12px, it insets
    // the icon and the clear button by the same amount. WordPress 7.1
    // does not have the padding, the two icons draw at the edges of the
    // control and they are not aligned with each other.
    .components-input-control-prefix-wrapper,
    .components-input-control-suffix-wrapper {
      display: flex;
      align-items: center;
    }

    .components-input-control-prefix-wrapper {
      padding-inline-start: 12px;
    }

    .components-input-control-suffix-wrapper {
      padding-inline-end: 12px;
    }

    .components-input-control__input {
      flex: 1 1 auto;
      min-width: 0;
      height: 40px;
      margin: 0;
      padding: 0 4px;
      background: transparent;
      border: 0;
      border-radius: 0;
      box-shadow: none;
      outline: none;
      font-size: 13px;

      // The browser shows a clear button of its own in a search input,
      // the control already has a reset button in the suffix.
      &::-webkit-search-decoration,
      &::-webkit-search-cancel-button,
      &::-webkit-search-results-button,
      &::-webkit-search-results-decoration {
        -webkit-appearance: none;
        appearance: none;
      }
    }

    .components-input-control__backdrop {
      position: absolute;
      inset: 0;
      border: 1px solid #8d8d8d;
      border-radius: 2px;
      pointer-events: none;
    }

    .components-input-control__container:hover
      .components-input-control__backdrop {
      border-color: #1e1e1e;
    }

    // WordPress 7.2 draws the focus of the input controls with an
    // outline. Use an outline here too, a border and a box shadow would
    // draw a second focus ring on newer versions of WordPress.
    .components-input-control__container:focus-within
      .components-input-control__backdrop {
      outline: var( --wp-admin-border-width-focus, 2px ) solid
        var( --wp-admin-theme-color, #007cba );
      outline-offset: var( --wp-admin-border-width-focus, 2px );
    }
  }

  // Icons list
  .icon-library {
    display: grid;
    grid-template-columns: repeat( auto-fit, minmax( 9em, 1fr ) );
    grid-auto-rows: max-content;
    gap: 0.5em;
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;

    /* box-shadow: inset 0 0 2px rgba(0, 0, 0, 0.4); */

    svg {
      width: 4em;
      height: 4em;
    }

    .title {
      max-height: 1.7em;
      font-size: 0.85em;
      line-height: 1.5;
      text-align: center;
      word-break: break-word;
    }

    > * {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 1.5em 1em;
      overflow: hidden;
      border: 1px solid #ddd;
      border-radius: 4px;
      cursor: pointer;
    }

    .selected {
      background-color: #ccc;
    }

    &:empty::before {
      display: block;
      width: 100%;
      padding: 2rem;
      text-align: center;
      content: attr( data-empty );
      border: 1px solid #ddd;
      border-radius: 4px;
    }
  }

  // Pagination
  .pagination {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 8px 0;
    font-size: 1.5em;

    > li {
      margin: 0 5px;

      &:only-child {
        display: none;
      }

      &.active {
        a {
          color: #3c434a;
        }
      }

      &:not( .active ) {
        a {
          cursor: pointer;
        }
      }

      &.ellipsis span {
        display: block;
        padding: 5px 10px;
        color: #757575;
      }
    }

    a {
      display: block;
      padding: 5px 10px;
    }
  }

  // The actions keep their height, the grid takes the space that is
  // left above them.
  .icon-submit {
    flex: 0 0 auto;
    margin-top: 12px;
  }
`;

/**
 * Form for inserting icons from the icon library
 *
 * @param {BrowseIconsModalProps} props Component props.
 *
 * @return {WPComponent}.
 */
// The default keywords of the modal, a new array on every render would
// break the memoization of the grid.
const NO_KEYWORDS = [];

// The number of the icons that one page of the grid holds.
const ICONS_PER_PAGE = 120;

// The number of the icons that the grid renders in one batch. The markup of
// the icons of a page is sanitized in batches, the page appears at once and
// the other icons of the page fill it in shortly after.
const ICONS_PER_BATCH = 16;

// The time that the search waits after a keystroke before it filters the
// icons, the grid is not filtered while the user types.
const SEARCH_DELAY = 150;

// An empty list of the icons, the memoized properties keep the reference.
const NO_ICONS = [];

/**
 * The text of an icon that the search matches.
 *
 * @param {Object} icon The icon.
 * @return {string} The text of the icon.
 */
const getSearchText = ( { name, title, categories, tags } ) =>
  [
    name,
    title,
    Array.isArray( categories ) ? categories.join( " " ) : categories,
    Array.isArray( tags ) ? tags.join( " " ) : tags,
  ]
    .filter( Boolean )
    .join( " " )
    .toLowerCase();

/**
 * The pages that the pagination shows.
 *
 * @param {number} currentPage The page that is opened.
 * @param {number} pageCount   The number of the pages.
 * @return {Array} The pages and the ellipses.
 */
const getPaginationItems = ( currentPage, pageCount ) => {
  if ( pageCount <= 7 ) {
    return Array.from( { length: pageCount }, ( _, index ) => index + 1 );
  }

  const start = Math.max( 2, currentPage - 2 );
  const end = Math.min( pageCount - 1, currentPage + 2 );
  const items = [ 1 ];

  if ( start > 2 ) {
    items.push( "ellipsis" );
  }

  for ( let page = start; page <= end; page++ ) {
    items.push( page );
  }

  if ( end < pageCount - 1 ) {
    items.push( "ellipsis" );
  }

  items.push( pageCount );

  return items;
};

/**
 * An icon of the grid.
 *
 * The icon is memoized: the grid rerenders on every keystroke of the search,
 * the icons of the grid rerender only when their selected state changes.
 *
 * @param {Object} props             The properties of the icon.
 * @param {Object} props.item        The icon.
 * @param {boolean} props.isSelected Whether the icon is selected.
 * @param {Function} props.onSelect  The callback that selects the icon.
 *
 * @return {WPComponent} The element of the icon.
 */
const IconItem = memo( function IconItem( { item, isSelected, onSelect } ) {
  const { name, title, safeIcon, categories, tags, provider } = item;

  return (
    <div
      data-name={ name }
      data-categories={ categories }
      data-tags={ tags }
      data-provider={ provider }
      className={ clsx( { selected: isSelected } ) }
      onClick={ ( event ) => onSelect( item, event ) }
    >
      <div
        dangerouslySetInnerHTML={ { __html: safeIcon } }
        className="icon"
      ></div>
      <span className="title">{ title }</span>
    </div>
  );
} );

/**
 * The icons of the visible page of the grid.
 *
 * The grid is memoized: the term of the search changes on every keystroke,
 * the icons of the grid are not mapped again until the term is applied.
 *
 * @param {Object} props              The properties of the grid.
 * @param {Array} props.icons         The icons of the page.
 * @param {string} props.selectedIcon The markup of the selected icon.
 * @param {Function} props.onSelect   The callback that selects an icon.
 *
 * @return {Array} The elements of the icons.
 */
const IconGrid = memo( function IconGrid( { icons, selectedIcon, onSelect } ) {
  return icons.map( ( item, index ) => (
    <IconItem
      key={ sanitizeSlug( `${ item.provider }-${ item.name }-${ index }` ) }
      item={ item }
      isSelected={ selectedIcon === item.safeIcon }
      onSelect={ onSelect }
    />
  ) );
} );

/**
 * Form for inserting icons from the icon library
 *
 * The grid of the icons lives in a host that stays out of the modal: the
 * modal closes by stopping its rendering and the host is detached from
 * the document with the grid inside, the icons are not rendered again
 * when the modal opens again.
 *
 * @param {BrowseIconsModalProps} props Component props.
 *
 * @return {WPComponent}.
 */
export const BrowseIconsModal = memo( function BrowseIconsModal( {
  title = __( "Icon library" ),
  isModalOpen = false,
  setIsModalOpen,
  icons,
  keywords = NO_KEYWORDS,
  value = "",
  onSubmit = noop,
  onCancel = noop,
  className,
} ) {
  // Define iconRaw
  const [ iconRaw, setIconRaw ] = useState( value );
  const disabledSubmit = ! iconRaw;

  // The icon of the block changes outside of the modal, for example with
  // the undo of the editor, the modal takes the new icon when it changes.
  useEffect( () => {
    setIconRaw( value );
  }, [ value ] );

  const libraryRef = useRef( null );
  const listRef = useRef( null );
  const iconsReady = icons && !! icons.length;
  const isDataReady = iconsReady && isModalOpen;

  // The host of the grid, it is detached from the document when the modal
  // is closed and it is appended to the modal when it opens.
  const gridHostRef = useRef( null );

  if ( ! gridHostRef.current ) {
    gridHostRef.current = document.createElement( "div" );
    gridHostRef.current.className = "icon-library-grid";
  }

  // The grid of the icons is built in the background, shortly after the
  // icons of the library arrive, so the first opening of the modal does
  // not wait for it. The grid is built at once when the modal opens
  // before the priming is done. Once it is built it stays built, it is
  // not destroyed when the modal closes.
  const wasOpenRef = useRef( false );

  if ( isModalOpen ) {
    wasOpenRef.current = true;
  }

  // Focus on search box
  const searchRef = useRef( null );
  useEffect( () => {
    if ( isDataReady ) {
      searchRef.current?.focus();
    }
  }, [ isDataReady ] );

  // Create submit ref
  const submitRef = useRef( null );

  // The term of the search box and the term that filters the grid, the
  // term of the grid is applied after the user stops typing.
  const [ searchText, setSearchText ] = useState( "" );
  const [ searchTerm, setSearchTerm ] = useState( "" );
  const [ page, setPage ] = useState( 1 );
  const searchTimeoutRef = useRef( null );

  // The normalized text of the icons, it is built once when the icons of
  // the library arrive, the search does not normalize the text of every
  // icon on every keystroke.
  const searchIndex = useMemo(
    () => ( icons ?? [] ).map( getSearchText ),
    [ icons ]
  );

  // The search matches the name, the title, the categories and the tags of
  // the icons. The grid holds the icons of one page, the search does not
  // read the markup of the icons until the page is rendered.
  const filteredIcons = useMemo( () => {
    const term = searchTerm.trim().toLowerCase();

    if ( ! term ) {
      return icons ?? [];
    }

    return ( icons ?? [] ).filter( ( item, index ) =>
      searchIndex[ index ]?.includes( term )
    );
  }, [ icons, searchIndex, searchTerm ] );

  const pageCount = Math.max(
    1,
    Math.ceil( filteredIcons.length / ICONS_PER_PAGE )
  );
  const currentPage = Math.min( page, pageCount );

  const [ isPrimed, setIsPrimed ] = useState( false );

  useEffect( () => {
    if ( ! iconsReady || isPrimed ) {
      return undefined;
    }

    const timeout = setTimeout( () => setIsPrimed( true ), 1200 );

    return () => clearTimeout( timeout );
  }, [ iconsReady, isPrimed ] );

  const changePage = useCallback( ( nextPage ) => {
    setPage( nextPage );

    if ( listRef.current ) {
      listRef.current.scrollTop = 0;
    }
  }, [] );

  // Apply the term of the search to the grid.
  const applySearch = useCallback( ( term ) => {
    setSearchTerm( term );
    setPage( 1 );

    if ( listRef.current ) {
      listRef.current.scrollTop = 0;
    }
  }, [] );

  // The term of the search box is applied after the user stops typing. An
  // empty term is applied at once: the grid shows every icon again.
  const searchIcons = useCallback(
    ( term ) => {
      setSearchText( term );

      if ( searchTimeoutRef.current ) {
        clearTimeout( searchTimeoutRef.current );
        searchTimeoutRef.current = null;
      }

      if ( ! term.trim() ) {
        applySearch( term );
        return;
      }

      searchTimeoutRef.current = setTimeout( () => {
        searchTimeoutRef.current = null;
        applySearch( term );
      }, SEARCH_DELAY );
    },
    [ applySearch ]
  );

  // The quick search applies the term at once.
  const searchKeyword = useCallback(
    ( term ) => {
      if ( searchTimeoutRef.current ) {
        clearTimeout( searchTimeoutRef.current );
        searchTimeoutRef.current = null;
      }

      setSearchText( term );
      applySearch( term );
    },
    [ applySearch ]
  );

  useEffect(
    () => () => {
      if ( searchTimeoutRef.current ) {
        clearTimeout( searchTimeoutRef.current );
      }
    },
    []
  );

  // Handle modal close event.
  const closeModal = useCallback( () => {
    setIsModalOpen( false );
    onCancel();
  }, [ setIsModalOpen, onCancel ] );

  // Select an icon of the grid, a double click selects the icon and inserts
  // it into the block.
  const selectIcon = useCallback(
    ( item, event ) => {
      if ( event?.detail === 2 ) {
        onSubmit( item.safeIcon );
        closeModal();
      } else {
        setIconRaw( item.safeIcon );
      }
    },
    [ onSubmit, closeModal ]
  );

  // The content of the grid, it is rendered into the host of the grid.
  // The content is memoized: the renders of the editor do not reconcile
  // the icons of the grid while the modal is closed.
  const shouldRenderGrid = iconsReady && ( isPrimed || wasOpenRef.current );

  // The icons of the visible page. The page holds the icons of the
  // library, the markup of the icons is sanitized in batches, so the
  // sanitizer does not block the editor for a long time.
  const pageIcons = useMemo( () => {
    if ( ! shouldRenderGrid ) {
      return NO_ICONS;
    }

    const start = ( currentPage - 1 ) * ICONS_PER_PAGE;

    return filteredIcons.slice( start, start + ICONS_PER_PAGE );
  }, [ shouldRenderGrid, filteredIcons, currentPage ] );

  // The first batch of the page is sanitized at once, so the page appears
  // when it is opened. The other icons of the page are sanitized in the
  // batches that follow.
  const firstSafeIcons = useMemo(
    () =>
      pageIcons.slice( 0, ICONS_PER_BATCH ).map( ( item ) => ( {
        ...item,
        safeIcon: getCachedIconMarkup( item.icon ),
      } ) ),
    [ pageIcons ]
  );

  const [ extraSafeIcons, setExtraSafeIcons ] = useState( {
    pageIcons: null,
    icons: NO_ICONS,
  } );

  // The icons of the page that are not rendered in the first batch. The
  // icons of the previous page are not rendered when the page changes.
  const extraIcons =
    extraSafeIcons.pageIcons === pageIcons ? extraSafeIcons.icons : NO_ICONS;

  const safeIcons = useMemo(
    () => firstSafeIcons.concat( extraIcons ),
    [ firstSafeIcons, extraIcons ]
  );

  useEffect( () => {
    if ( pageIcons.length <= ICONS_PER_BATCH ) {
      return undefined;
    }

    let cancelled = false;
    let index = ICONS_PER_BATCH;
    let timeout;

    const renderBatch = () => {
      if ( cancelled ) {
        return;
      }

      const end = Math.min( index + ICONS_PER_BATCH, pageIcons.length );
      const batch = pageIcons.slice( index, end ).map( ( item ) => ( {
        ...item,
        safeIcon: getCachedIconMarkup( item.icon ),
      } ) );

      index = end;

      setExtraSafeIcons( ( previous ) =>
        previous.pageIcons === pageIcons
          ? {
              pageIcons,
              icons: previous.icons.concat( batch ),
            }
          : {
              pageIcons,
              icons: batch,
            }
      );

      if ( index < pageIcons.length ) {
        timeout = setTimeout( renderBatch, 0 );
      }
    };

    timeout = setTimeout( renderBatch, 0 );

    return () => {
      cancelled = true;
      clearTimeout( timeout );
    };
  }, [ pageIcons ] );

  const paginationItems = useMemo(
    () => getPaginationItems( currentPage, pageCount ),
    [ currentPage, pageCount ]
  );

  const gridBody = useMemo( () => {
    return shouldRenderGrid ? (
      <div
        ref={ libraryRef }
        id="icon-library"
        className="icon-library-wrapper show-library"
      >
        <Flex className="icon-filter">
          <FlexItem className="icon-filter__search">
            <SearchControl
              ref={ searchRef }
              placeholder={ __( "Search icon…" ) }
              value={ searchText }
              onChange={ searchIcons }
              className="js-search-icons"
            />
          </FlexItem>
          <FlexItem className="icon-filter__keywords">
            { keywords && !! keywords.length && (
              <ul className="keywords">
                <li>
                  <span className="keyword-label">
                    { __( "Quick search:" ) }
                  </span>
                </li>
                { keywords.map( ( word ) => (
                  <li key={ word }>
                    <span
                      className={ clsx( "keyword", {
                        "is-selected": word === searchText,
                      } ) }
                      onClick={ () => searchKeyword( word ) }
                    >
                      { word }
                    </span>
                  </li>
                ) ) }
              </ul>
            ) }
          </FlexItem>
        </Flex>
        <div
          ref={ listRef }
          className="icon-library list"
          data-empty={ __( "Nothing found, try searching again." ) }
        >
          <IconGrid
            icons={ safeIcons }
            selectedIcon={ iconRaw }
            onSelect={ selectIcon }
          />
        </div>
        <ul className="pagination">
          { paginationItems.map( ( item, index ) =>
            "ellipsis" === item ? (
              <li key={ `ellipsis-${ index }` } className="ellipsis">
                <span>...</span>
              </li>
            ) : (
              <li
                key={ item }
                className={ clsx( { active: item === currentPage } ) }
              >
                <a
                  className="page"
                  href={ `#page-${ item }` }
                  aria-label={ sprintf(
                    /* translators: %d: the number of the page. */
                    __( "Page %d" ),
                    item
                  ) }
                  aria-current={ item === currentPage ? "page" : undefined }
                  onClick={ ( event ) => {
                    event.preventDefault();
                    changePage( item );
                  } }
                >
                  { item }
                </a>
              </li>
            )
          ) }
        </ul>
      </div>
    ) : null;
  }, [
    shouldRenderGrid,
    safeIcons,
    searchText,
    iconRaw,
    keywords,
    selectIcon,
    searchKeyword,
    changePage,
    currentPage,
    paginationItems,
  ] );

  // The grid is rendered into the host, the host is detached from the
  // document while the modal is closed and it is appended to the modal
  // when it opens. The element of the portal is memoized: the renders of
  // the editor do not reconcile the grid while the modal is closed.
  const grid = useMemo(
    () => ( gridBody ? createPortal( gridBody, gridHostRef.current ) : null ),
    [ gridBody ]
  );

  return (
    <>
      { grid }
      { ! isModalOpen ? null : (
        <ModalStyled
          title={ title }
          closeLabel={ __( "Close" ) }
          onRequestClose={ () => closeModal() }
          className={ clsx( "icon-libary-modal", className ) }
          isFullScreen
          onKeyDown={ ( event ) => {
            if ( event.keyCode === ENTER && ! disabledSubmit ) {
              const activeElement =
                searchRef.current?.ownerDocument.activeElement;
              const nodeName = activeElement?.nodeName?.toLowerCase() ?? "";

              if (
                ! (
                  activeElement === searchRef.current ||
                  ( nodeName === "button" &&
                    activeElement !== submitRef.current )
                )
              ) {
                event.preventDefault();
                onSubmit( iconRaw );

                closeModal();
              }
            }
          } }
        >
          <div className="icon-library-content">
            { iconsReady ? (
              <div
                className="icon-library-host"
                ref={ ( node ) => {
                  // The host of the grid is appended to the modal, the grid
                  // is not rendered again when the modal opens again.
                  if (
                    node &&
                    gridHostRef.current &&
                    gridHostRef.current.parentNode !== node
                  ) {
                    node.appendChild( gridHostRef.current );
                  }
                } }
              ></div>
            ) : (
              <div className="icon-library-loading">
                <Spinner />
              </div>
            ) }

            <Flex className="icon-submit">
              <FlexItem>
                <Button variant="secondary" onClick={ () => closeModal() }>
                  { __( "Cancel" ) }
                </Button>
              </FlexItem>
              <FlexItem>
                <Button
                  disabled={ disabledSubmit }
                  variant="primary"
                  type="submit"
                  ref={ submitRef }
                  onClick={ () => {
                    onSubmit( iconRaw );

                    closeModal();
                  } }
                >
                  { __( "Insert icon" ) }
                </Button>
              </FlexItem>
            </Flex>
          </div>
        </ModalStyled>
      ) }
    </>
  );
} );
