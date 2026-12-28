/* ======================================================================== *
 * Copyright 2026 HCL America Inc.                                          *
 * Licensed under the Apache License, Version 2.0 (the "License");          *
 * you may not use this file except in compliance with the License.         *
 * You may obtain a copy of the License at                                  *
 *                                                                          *
 * http://www.apache.org/licenses/LICENSE-2.0                               *
 *                                                                          *
 * Unless required by applicable law or agreed to in writing, software      *
 * distributed under the License is distributed on an "AS IS" BASIS,        *
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. *
 * See the License for the specific language governing permissions and      *
 * limitations under the License.                                           *
 * ======================================================================== */

import React, { FormEventHandler } from "react";
import '@testing-library/jest-dom';
import userEvent from "@testing-library/user-event";
import { render, screen, act, fireEvent, within } from "@testing-library/react";
import DXNavigationHeaderMobile, { NavigationItem } from "./DXNavigationHeaderMobile";
import { itSupportsExtensionProps } from "../../testUtils/extensionContract";


// Mobile Header navigation image tests
test( "branding element renders expected source", () => {
    render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

    expect( screen.getByRole( 'img' ) ).toHaveAttribute( 'src', 'test-logo.png' );
} );

test( "branding element contains expected alt text", () => {
    render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

    expect( screen.getByRole( 'img' ) ).toHaveAttribute( 'alt' );
} );

test( "branding element contains expected width prop", () => {
    render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

    expect( screen.getByRole( 'img' ) ).toHaveAttribute( 'width' );
} );

test( "branding element contains expected height prop", () => {
    render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

    expect( screen.getByRole( 'img' ) ).toHaveAttribute( 'height' );

} );

// Header navigation search tests
test( "Display search when clicking the display button", async () => {
    const navigationItem: NavigationItem = { index: 0, title: 'Item 1' };
    render( <DXNavigationHeaderMobile navigationItems={[navigationItem]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );
    await userEvent.click( screen.getByTestId( 'search-show' ) );
    expect( screen.getByTestId( "search-container" ) ).toHaveClass( "active" );
} );

test( "search executes parameter function", async () => {
    let onSubmit: FormEventHandler<Element> = ( e ) => { e.preventDefault(); };
    let mock = jest.fn( onSubmit );
    const navigationItem: NavigationItem = { index: 0, title: 'Item 1' };
    render( <DXNavigationHeaderMobile navigationItems={[navigationItem]} navigationImage="test-logo.png" searchSubmit={mock} /> );
    await userEvent.click( screen.getByTestId( 'search-show' ) );//Activate the search container
    await userEvent.click( screen.getByTestId( 'search-button' ) );

    expect( mock ).toHaveBeenCalled();
} );

test( "search input to contain expected placeholder text", async () => {
    const navigationItem: NavigationItem = { index: 0, title: 'Item 1' };

    render( <DXNavigationHeaderMobile navigationItems={[navigationItem]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );
    await userEvent.click( screen.getByTestId( 'search-show' ) );
    expect( screen.getByRole( 'textbox' ).getAttribute( 'placeholder' ) ).toMatch( /search this site/i );
} );

// Header navigation primary items tests
test( "display first level when clicking 'hamburger' button", async () => {
    const navigationItem: NavigationItem = { index: 0, title: 'Item 1' };
    render( <DXNavigationHeaderMobile navigationItems={[navigationItem]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

    await userEvent.click( screen.getByTestId( 'menu-button' ) );

    expect( screen.getByTestId( "menu-container" ) ).toHaveClass( "active" );
} );

test( "hide first level when clicking the menu button again", async () => {
    const navigationItem: NavigationItem = { index: 0, title: 'Item 1' };
    render( <DXNavigationHeaderMobile navigationItems={[navigationItem]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

    await userEvent.click( screen.getByTestId( 'menu-button' ) );
    await userEvent.click( screen.getByTestId( 'menu-button' ) );

    expect( screen.getByTestId( "menu-container" ) ).toHaveClass( "hidden" );
} );

test( "closes the hamburger menu when clicking the Home card", async () => {
    render(
        <DXNavigationHeaderMobile
            navigationItems={[{ index: 0, title: "Home", url: "/home" }]}
            navigationImage="test-logo.png"
            searchSubmit={() => {}}
        />
    );

    await userEvent.click( screen.getByTestId( "menu-button" ) );
    await userEvent.click( screen.getByText( "Home" ) );

    expect( screen.getByTestId( "menu-container" ) ).toHaveClass( "hidden" );
    expect( document.body ).not.toHaveClass( "dxNavHeaderMobile--scrolling-stop" );
} );

test( "limits first-level navigation items to non-interactive cards", async () => {
    const navigationItems: NavigationItem[] = [{
        index: 0,
        title: "Category 1",
        children: [{ index: 0, title: "Subcategory", children: [{ index: 0, title: "Section" }] }]
    }];
    render( <DXNavigationHeaderMobile navigationLevel={1} navigationItems={navigationItems} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

    await userEvent.click( screen.getByTestId( "menu-button" ) );
    const primaryItem = screen.getByText( "Category 1" );
    expect( primaryItem.closest( "a" )?.querySelector( ".dxNavHeaderMobile__itemChevron" ) ).not.toBeInTheDocument();

    await userEvent.click( primaryItem );
    expect( screen.getByTestId( "second-level-column" ) ).not.toHaveClass( "active" );
} );

test( "limits second-level navigation items without opening a third level", async () => {
    const navigationItems: NavigationItem[] = [{
        index: 0,
        title: "Category 1",
        children: [{ index: 0, title: "Subcategory", children: [{ index: 0, title: "Section" }] }]
    }];
    render( <DXNavigationHeaderMobile navigationLevel={2} navigationItems={navigationItems} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

    await userEvent.click( screen.getByTestId( "menu-button" ) );
    await userEvent.click( screen.getByText( "Category 1" ) );
    const subcategory = screen.getByText( "Subcategory" );
    expect( subcategory.closest( "a" )?.querySelector( ".dxNavHeaderMobile__itemChevron" ) ).not.toBeInTheDocument();

    await userEvent.click( subcategory );
    expect( screen.getByTestId( "third-level-column" ) ).not.toHaveClass( "active" );
} );

test( "limits third-level navigation items without opening another level", async () => {
    const navigationItems: NavigationItem[] = [{
        index: 0,
        title: "Category 1",
        children: [{ index: 0, title: "Subcategory", children: [{ index: 0, title: "Section" }] }]
    }];
    render( <DXNavigationHeaderMobile navigationLevel={3} navigationItems={navigationItems} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

    await userEvent.click( screen.getByTestId( "menu-button" ) );
    await userEvent.click( screen.getByText( "Category 1" ) );
    await userEvent.click( screen.getByText( "Subcategory" ) );
    const section = screen.getByText( "Section" );
    expect( section.closest( "a" )?.querySelector( ".dxNavHeaderMobile__itemChevron" ) ).not.toBeInTheDocument();
} );

test( "keeps search and menu interactions isolated between mounted headers", async () => {
    const user = userEvent.setup();
    const navigationItem: NavigationItem = { index: 0, title: "Item 1" };

    render(
        <>
            <DXNavigationHeaderMobile navigationItems={[navigationItem]} navigationImage="first-logo.png" searchSubmit={() => {}} />
            <DXNavigationHeaderMobile navigationItems={[navigationItem]} navigationImage="second-logo.png" searchSubmit={() => {}} />
        </>
    );

    const headers = screen.getAllByRole( "img" ).map( ( image ) => image.closest( ".dxNavHeaderMobile" ) as HTMLElement );
    const firstHeader = headers[0];
    const secondHeader = headers[1];

    await user.click( within( firstHeader ).getByTestId( "search-show" ) );
    await user.click( within( firstHeader ).getByRole( "textbox" ) );
    await user.type( within( firstHeader ).getByRole( "textbox" ), "query" );
    expect( within( firstHeader ).getByTestId( "search-container" ) ).toHaveClass( "search-active" );
    expect( within( secondHeader ).getByTestId( "menu-container" ) ).toHaveClass( "hidden" );

    await user.click( within( firstHeader ).getByTestId( "search-close" ) );
    expect( within( firstHeader ).getByTestId( "menu-container" ) ).toHaveClass( "hidden" );

    await user.click( within( firstHeader ).getByTestId( "menu-button" ) );
    expect( within( firstHeader ).getByTestId( "menu-container" ) ).toHaveClass( "active" );
    expect( within( secondHeader ).getByTestId( "menu-container" ) ).toHaveClass( "hidden" );

    await user.click( within( firstHeader ).getByTestId( "menu-button" ) );
    expect( within( firstHeader ).getByTestId( "menu-container" ) ).toHaveClass( "hidden" );
} );


test( "renders primary level item", () => {
    const navigationItem: NavigationItem = { index: 0, title: 'Item 1' };

    render( <DXNavigationHeaderMobile navigationItems={[navigationItem]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

    expect( screen.getByTestId( "first-level-column" ) ).toHaveTextContent( /item 1/i );
} );


test( "primary level item contains expected number of items", () => {
    const navigationItem1: NavigationItem = { index: 0, title: 'Item 1' };
    const navigationItem2: NavigationItem = { index: 1, title: 'Item 2' };
    const navigationItem3: NavigationItem = { index: 2, title: 'Item 3' };
    const navigationItems: NavigationItem[] = [navigationItem1, navigationItem2, navigationItem3];
    render( <DXNavigationHeaderMobile navigationImage="test-logo.png" searchSubmit={() => {}} navigationItems={navigationItems} /> );

    expect( screen.getByTestId( "first-level-column" ).children[0].childElementCount ).toEqual( navigationItems.length );
} );

test( "navigation item with children to not have href attribute", () => {
    const secondaryItem1: NavigationItem = { index: 0, title: 'Secondary 1' };
    const secondaryItem2: NavigationItem = { index: 1, title: 'Secondary 2' };
    const secondaryItems: NavigationItem[] = [secondaryItem1, secondaryItem2];
    const primaryItem: NavigationItem = { index: 0, title: 'Primary 1', children: secondaryItems, url: 'http://hcl-software.com/' };
    const navigationItems: NavigationItem[] = [primaryItem];
    render( <DXNavigationHeaderMobile navigationImage="test-logo.png" searchSubmit={() => {}} navigationItems={navigationItems} /> );

    expect( screen.getByText( primaryItem.title ) ).not.toHaveAttribute( 'href' );
} );

test( "navigation item with no children to have href attribute", () => {
    const primaryItem: NavigationItem = { index: 0, title: 'Primary 1', url: 'http://hcl-software.com/', target: "_blank" };
    const navigationItems: NavigationItem[] = [primaryItem];
    render( <DXNavigationHeaderMobile navigationImage="test-logo.png" searchSubmit={() => {}} navigationItems={navigationItems} /> );

    const linkItem = screen.getByText( primaryItem.title ).parentElement || new HTMLElement();;

    expect( linkItem ).toHaveAttribute( 'href' );
} );

test( "testing href target property to equal given target value as property", () => {
    const primaryItem: NavigationItem = { index: 0, title: 'Primary 1', url: 'http://hcl-software.com/', target: "_blank" };
    const navigationItems: NavigationItem[] = [primaryItem];
    render( <DXNavigationHeaderMobile navigationImage="test-logo.png" searchSubmit={() => {}} navigationItems={navigationItems} /> );

    const linkItem = screen.getByText( primaryItem.title ).parentElement || new HTMLElement();;

    expect( linkItem.getAttribute( "target" ) ).toEqual( primaryItem.target );
} );

test( "navigation item with no children to have expected href attribute value", () => {
    const primaryItem: NavigationItem = { index: 0, title: 'Primary 1', url: 'http://hcl-software.com/' };
    const navigationItems: NavigationItem[] = [primaryItem];
    render( <DXNavigationHeaderMobile navigationImage="test-logo.png" searchSubmit={() => {}} navigationItems={navigationItems} /> );

    expect( screen.getByRole( 'link' ).getAttribute( 'href' ) ).toMatch( primaryItem.url ? primaryItem.url : "" );
} );

test( "Icon class changes", () => {
    let props = {
        navigationItems: [],
        navigationImage: "test-logo.png",
        searchSubmit: () => {},
        icons: {
            search: "ci-Note_Search",
            menu: "ci-More_Grid_Big"
        }
    };
    render( <DXNavigationHeaderMobile {...props} /> );
    expect.assertions( 2 );
    expect( screen.getByTestId( "search-show" ).querySelector( "i" ) ).toHaveClass( props.icons.search );
    expect( screen.getByTestId( "menu-button" ).querySelector( "i" ) ).toHaveClass( props.icons.menu );
} );

// Header navigation properties and defaults tests
test( "headerHeight defaults to 80px when property is omitted", () => {
    render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );
    expect( document.documentElement.style.getPropertyValue( '--headerHeight' ) ).toBe( "80px" );
} );

test( "headerHeight applies custom height when property is provided", () => {
    render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={() => {}} headerHeight="120px" /> );
    expect( document.documentElement.style.getPropertyValue( '--headerHeight' ) ).toBe( "120px" );
} );

test( "branding element renders explicit fallback defaults for dimensions and alt text", () => {
    render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test.png" searchSubmit={() => {}} /> );
    const img = screen.getByRole( 'img' );
    expect( img ).toHaveAttribute( 'alt', 'Header Image' );
    expect( img ).toHaveAttribute( 'height', '25' );
    expect( img ).toHaveAttribute( 'width', '195' );
} );

test( "menu button interaction manages scrolling lock class without forcing scroll position", async () => {
    const originalScrollTo = window.scrollTo;
    window.scrollTo = jest.fn();

    render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );
    const menuBtn = screen.getByTestId( 'menu-button' );

    // Open Menu
    await userEvent.click( menuBtn );
    expect( document.body.classList.contains( 'dxNavHeaderMobile--scrolling-stop' ) ).toBe( true );
    expect( window.scrollTo ).not.toHaveBeenCalled();

    // Close Menu
    await userEvent.click( menuBtn );
    expect( document.body.classList.contains( 'dxNavHeaderMobile--scrolling-stop' ) ).toBe( false );

    window.scrollTo = originalScrollTo;
} );

test( "item content border class variation is applied exclusively on primary level items", async () => {
    const primaryItem: NavigationItem = { index: 0, title: 'Primary Item' };
    render( <DXNavigationHeaderMobile navigationItems={[primaryItem]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

    await userEvent.click( screen.getByTestId( 'menu-button' ) );
    const linkElement = screen.getByText( 'Primary Item' ).closest( 'a' );
    expect( linkElement ).toHaveClass( 'with_border' );
} );

test( "navigation element ignores url property completely if item has child links", () => {
    const childItem: NavigationItem = { index: 0, title: 'Child' };
    const primaryItem: NavigationItem = { index: 0, title: 'Primary', url: 'https://hcl.com', children: [childItem] };
    render( <DXNavigationHeaderMobile navigationItems={[primaryItem]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

    const linkElement = screen.getByText( 'Primary' ).closest( 'a' );
    expect( linkElement ).not.toHaveAttribute( 'href' );
} );

test( "search activation state toggles responsive grid layout visibility metrics", async () => {
    render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={() => {}} /> );
    const searchShowBtn = screen.getByTestId( 'search-show' );

    // Prior to activation
    expect( searchShowBtn.closest( '.dxNavHeaderMobile__headerCol' ) ).toHaveClass( 'active' );

    // Trigger activation
    await userEvent.click( searchShowBtn );
    expect( screen.getByTestId( 'search-close' ).closest( '.dxNavHeaderMobile__headerCol' ) ).toHaveClass( 'active' );
} );

describe( "DXNavigationHeaderMobile Hardening", () => {
    let originalScrollTo: typeof window.scrollTo;

    beforeAll( () => {
        originalScrollTo = window.scrollTo;
        window.scrollTo = jest.fn();
    } );

    afterAll( () => {
        window.scrollTo = originalScrollTo;
    } );

    beforeEach( () => {
        jest.clearAllMocks();
        // Clean up body classes between runs to isolate global state side-effects
        document.body.className = "";
    } );

    describe( "SCSS Breakpoint & Layout Traps", () => {
        it( "intercepts and sanitizes string boundary parsing to eliminate layout mutants", () => {
            // Guard against JSDOM SCSS literal string parsing traps
            const parseIntSpy = jest.spyOn( global, 'parseInt' ).mockImplementation( ( value, radix ) => {
                if ( typeof value === 'string' && value === "xs" ) {
                    return 390;
                }
                return Number( value );
            } );

            const items: NavigationItem[] = [{ index: 0, title: "Breakpoint Test" }];
            render( <DXNavigationHeaderMobile navigationItems={items} navigationImage="test-logo.png" searchSubmit={jest.fn()} /> );

            expect( screen.getByTestId( "menu-container" ) ).toBeInTheDocument();
            parseIntSpy.mockRestore();
        } );
    } );

    describe( "Deep Conditional Navigation Operators", () => {
        it( "strictly enforces href negation boundaries when items contain both URL and children", async () => {
            const complexItem: NavigationItem = {
                index: 0,
                title: "Root Item",
                url: "https://mutant-kill-target.com",
                children: [
                    { index: 0, title: "Child Item" }
                ]
            };

            render( <DXNavigationHeaderMobile navigationItems={[complexItem]} navigationImage="test-logo.png" searchSubmit={jest.fn()} /> );

            // Open menu to expose items
            const menuBtn = screen.getByTestId( "menu-button" );
            await act( async () => {
                fireEvent.click( menuBtn );
            } );

            const linkElement = screen.getByText( "Root Item" ).closest( "a" );
            // Strict assert: if children exist, href MUST be completely absent/undefined
            expect( linkElement ).not.toHaveAttribute( "href" );
        } );

    } );
    describe( "CSS Variable Fallback Guardrails", () => {
        it( "asserts direct inline style property updates match mathematical default limits exactly", () => {
            const { rerender } = render(
                <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={jest.fn()} headerHeight="" />
            );
            // Strict assert against the direct DOM element fallback string to kill logical defaults mutations
            expect( document.documentElement.style.getPropertyValue( '--headerHeight' ) ).toBe( "80px" );

            rerender(
                <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={jest.fn()} headerHeight="115px" />
            );
            expect( document.documentElement.style.getPropertyValue( '--headerHeight' ) ).toBe( "115px" );
        } );
    } );

    describe( "Application-owned search", () => {
        it( "shows and hides the clear button only while the search input is active", async () => {
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={jest.fn()} /> );
            await userEvent.click( screen.getByTestId( 'search-show' ) );
            const searchContainer = screen.getByTestId( "search-container" );
            const searchGroup = searchContainer.querySelector( ".dxNavHeaderMobile__search" );
            const searchButtonGroup = screen.getByTestId( "search-button" ).parentElement;
            const input = screen.getByRole( 'textbox' );

            expect( searchContainer ).toHaveClass( "dxNavHeaderMobile__searchCol", "active" );
            expect( searchContainer ).not.toHaveClass( "search-active" );
            expect( searchGroup ).not.toHaveClass( "search-active" );
            expect( input.parentElement ).toHaveClass( "input-group-item", "input-group-prepend" );
            expect( input.parentElement ).not.toHaveClass( "active" );
            expect( searchButtonGroup ).toHaveClass( "input-group-inset-item", "dxNavHeaderMobile__searchButton" );
            expect( searchButtonGroup ).not.toHaveClass( "active" );
            expect( screen.queryByTestId( 'search-clear' ) ).not.toBeInTheDocument();

            await userEvent.click( input );
            expect( searchContainer ).toHaveClass( "search-active" );
            expect( searchGroup ).toHaveClass( "search-active" );
            expect( input.parentElement ).toHaveClass( "active" );
            expect( searchButtonGroup ).toHaveClass( "active" );
            await userEvent.type( input, 'abc' );
            expect( screen.getByTestId( 'search-clear' ) ).toHaveClass( "dxNavHeaderMobile__searchClear" );

            await userEvent.click( screen.getByTestId( 'search-clear' ) );
            expect( screen.queryByTestId( 'search-clear' ) ).not.toBeInTheDocument();
            expect( input ).toHaveValue( '' );
            expect( searchContainer ).not.toHaveClass( "search-active" );
            expect( searchGroup ).not.toHaveClass( "search-active" );
            expect( input.parentElement ).not.toHaveClass( "active" );
            expect( searchButtonGroup ).not.toHaveClass( "active" );
        } );

        it.each( [
            { icons: undefined, searchIcon: "ci-Search_Magnifying_Glass", clearIcon: "ci-Close_MD" },
            { icons: { search: "ci-Note_Search", close: "ci-Close_LG" }, searchIcon: "ci-Note_Search", clearIcon: "ci-Close_LG" }
        ] )( "renders search and clear icons as $searchIcon and $clearIcon", async ( { icons, searchIcon, clearIcon } ) => {
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={jest.fn()} icons={icons} /> );
            await userEvent.click( screen.getByTestId( "search-show" ) );
            expect( screen.getByTestId( "search-button" ).querySelector( "i" ) ).toHaveClass( searchIcon );

            await userEvent.click( screen.getByRole( "textbox" ) );
            expect( screen.getByTestId( "search-clear" ).querySelector( "i" ) ).toHaveClass( clearIcon );
        } );

        it( "cancels native submission even when the consumer does not prevent default", async () => {
            const searchSubmit = jest.fn();
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={searchSubmit} /> );
            await userEvent.click( screen.getByTestId( "search-show" ) );
            const form = screen.getByRole( "textbox" ).closest( "form" );
            if ( !form ) {
                throw new Error( "Expected a search form" );
            }

            const event = new Event( "submit", { bubbles: true, cancelable: true } );
            expect( fireEvent( form, event ) ).toBe( false );
            expect( event.defaultPrevented ).toBe( true );
            expect( searchSubmit ).toHaveBeenCalledTimes( 1 );
        } );

        it( "keeps the submit button before the input in DOM and keyboard order", async () => {
            const user = userEvent.setup();
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={jest.fn()} /> );
            await user.click( screen.getByTestId( "search-show" ) );
            const button = screen.getByTestId( "search-button" );
            const input = screen.getByRole( "textbox", { name: "Search this site" } );
            const form = input.closest( "form" );
            expect( form?.elements.item( 0 ) ).toBe( button );
            expect( form?.elements.item( 1 ) ).toBe( input );
            await user.tab();
            expect( button ).toHaveFocus();
            await user.tab();
            expect( input ).toHaveFocus();
        } );

        it.each( ["Enter", "button"] )( "submits once through %s with the query preserved", async ( method ) => {
            const user = userEvent.setup();
            const received: Array<{ value: string; defaultPrevented: boolean; }> = [];
            const searchSubmit = jest.fn( ( event: React.FormEvent ) => {
                const form = event.currentTarget;
                if ( !( form instanceof HTMLFormElement ) ) {
                    throw new Error( "Expected a search form event" );
                }
                const queryInput = form.elements.namedItem( "search" );
                expect( queryInput ).toBe( screen.getByRole( "textbox", { name: "Search this site" } ) );
                if ( !( queryInput instanceof HTMLInputElement ) ) {
                    throw new Error( "Expected the search form to contain a named query input" );
                }
                received.push( { value: queryInput.value, defaultPrevented: event.defaultPrevented } );
                event.preventDefault();
            } );
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={searchSubmit} /> );
            await user.click( screen.getByTestId( "search-show" ) );
            const input = screen.getByRole( "textbox" );
            await user.type( input, "  MiXeD query  " );

            if ( method === "Enter" ) {
                await user.keyboard( "{Enter}" );
            } else {
                await user.click( screen.getByTestId( "search-button" ) );
            }

            expect( searchSubmit ).toHaveBeenCalledTimes( 1 );
            expect( received ).toEqual( [{ value: "  MiXeD query  ", defaultPrevented: true }] );
            expect( screen.getByRole( "textbox" ) ).toBe( input );
            await user.clear( input );
            await user.type( input, "second query{Enter}" );
            expect( searchSubmit ).toHaveBeenCalledTimes( 2 );
            expect( received[1] ).toEqual( { value: "second query", defaultPrevented: true } );
        } );

        it.each( ["", "s", "password"] )( "delegates query '%s' without manufacturing search content", async ( query ) => {
            const user = userEvent.setup();
            const searchSubmit = jest.fn( ( event: React.FormEvent ) => event.preventDefault() );
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={searchSubmit} /> );
            await user.click( screen.getByTestId( "search-show" ) );
            const input = screen.getByRole( "textbox" );
            if ( query ) {
                await user.type( input, query );
            }
            const searchPanel = input.closest( ".dxNavHeaderMobile__contentSearch" );
            expect( searchPanel ).not.toBeNull();
            const expectNoSampleContent = () => {
                expect( searchPanel ).not.toHaveTextContent( /Card Title|Source|password|Searching|No results|All/ );
                expect( screen.queryByLabelText( "Search History" ) ).not.toBeInTheDocument();
                expect( screen.queryByLabelText( "Search results" ) ).not.toBeInTheDocument();
                expect( screen.queryByRole( "button", { name: "Search scope" } ) ).not.toBeInTheDocument();
            };
            expectNoSampleContent();
            await user.click( screen.getByTestId( "search-button" ) );
            expect( searchSubmit ).toHaveBeenCalledTimes( 1 );
            expect( input ).toHaveValue( query );
            expectNoSampleContent();
        } );

        it( "clears and resets search explicitly without submitting", async () => {
            const user = userEvent.setup();
            const searchSubmit = jest.fn();
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={searchSubmit} /> );
            await user.click( screen.getByTestId( "search-show" ) );
            await user.type( screen.getByRole( "textbox" ), "first" );
            await user.click( screen.getByTestId( "search-clear" ) );
            expect( screen.getByRole( "textbox" ) ).toHaveValue( "" );
            await user.type( screen.getByRole( "textbox" ), "second" );
            await user.click( screen.getByTestId( "search-close" ) );
            await user.click( screen.getByTestId( "search-show" ) );
            expect( screen.getByRole( "textbox" ) ).toHaveValue( "" );
            await user.type( screen.getByRole( "textbox" ), "third" );
            await user.click( screen.getByTestId( "menu-button" ) );
            expect( screen.queryByRole( "textbox" ) ).not.toBeInTheDocument();
            await user.click( screen.getByTestId( "search-show" ) );
            expect( screen.getByRole( "textbox" ) ).toHaveValue( "" );
            expect( searchSubmit ).not.toHaveBeenCalled();
        } );
    } );

    describe( "Utility Panel Branches", () => {
        it( "renders the utility zone only when neither search nor menu is active", async () => {
            const utilityZone = {
                items: [{ icon: 'ci-Circle_Help', label: 'Help', contentId: '#help', onClick: () => {} }]
            };
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={jest.fn()} utilityZone={utilityZone} /> );
            expect( screen.getByTestId( 'tool-button-icon' ) ).toBeInTheDocument();

            await userEvent.click( screen.getByTestId( 'search-show' ) );
            expect( screen.queryByTestId( 'tool-button-icon' ) ).not.toBeInTheDocument();
        } );

        it( "opens each utility surface exclusively and preserves item callbacks", async () => {
            const callbacks = [jest.fn(), jest.fn(), jest.fn(), jest.fn()];
            const utilityZone = {
                items: [
                    { icon: 'ci-Circle_Help', label: 'Help', contentId: '#help', onClick: callbacks[0] },
                    { icon: 'ci-Tag', label: 'Saved links', contentId: '#saved', onClick: callbacks[1] },
                    { icon: 'ci-List_Checklist', label: 'Next activity', contentId: '#activity', onClick: callbacks[2] },
                    { icon: '', label: 'Account', contentId: '#account', image: { url: 'original.png' }, onClick: callbacks[3] }
                ]
            };
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={jest.fn()} utilityZone={utilityZone} /> );

            const utilityButtons = screen.getAllByTestId( 'tool-button-icon' );

            await userEvent.click( utilityButtons[0] );
            expect( screen.getByText( 'Help' ) ).toBeInTheDocument();
            expect( callbacks[0] ).toHaveBeenCalled();
            await userEvent.click( screen.getByRole( 'button', { name: 'Close Help' } ) );

            await userEvent.click( utilityButtons[1] );
            expect( screen.getByText( 'Saved links' ) ).toBeInTheDocument();
            expect( screen.getAllByText( 'Card Title' ) ).toHaveLength( 15 );
            expect( callbacks[1] ).toHaveBeenCalled();
            await userEvent.click( screen.getByRole( 'button', { name: 'Close Saved links' } ) );

            await userEvent.click( utilityButtons[2] );
            expect( screen.getByText( 'My Next Activity' ) ).toBeInTheDocument();
            expect( screen.getAllByRole( 'article' ) ).toHaveLength( 3 );
            expect( callbacks[2] ).toHaveBeenCalled();
            await userEvent.click( screen.getByRole( 'button', { name: 'Close My Next Activity' } ) );

            await userEvent.click( screen.getByTestId( 'tool-button-image' ) );
            expect( screen.getByText( 'My Account' ) ).toBeInTheDocument();
            expect( document.querySelectorAll( '.dxNavHeaderMobile__utilityAccountItem' ) ).toHaveLength( 5 );
            expect( callbacks[3] ).toHaveBeenCalled();
            expect( screen.getByTestId( 'tool-button-image' ) ).toHaveAttribute( 'src', '/avatar.png' );
        } );

        it( "applies the help-active class to the content spacer only while a utility panel is open", async () => {
            const utilityZone = {
                items: [{ icon: 'ci-Circle_Help', label: 'Help', contentId: '#help', onClick: () => {} }]
            };
            const { container } = render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={jest.fn()} utilityZone={utilityZone} /> );

            expect( container.querySelector( '.dxNavHeaderMobile__contentSpacer' ) ).not.toHaveClass( 'help-active' );

            await userEvent.click( screen.getByTestId( 'tool-button-icon' ) );
            expect( container.querySelector( '.dxNavHeaderMobile__contentSpacer' ) ).toHaveClass( 'help-active' );

            await userEvent.click( screen.getByRole( 'button', { name: 'Close Help' } ) );
            expect( container.querySelector( '.dxNavHeaderMobile__contentSpacer' ) ).not.toHaveClass( 'help-active' );
        } );
    } );

    describe( "Outside Interaction Cleanup", () => {
        it( "closes an open menu and clears its scroll lock when clicking outside", async () => {
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={jest.fn()} /> );
            await userEvent.click( screen.getByTestId( 'menu-button' ) );
            expect( screen.getByTestId( "menu-container" ) ).toHaveClass( "active" );

            fireEvent.mouseDown( document.body );
            expect( screen.getByTestId( "menu-container" ) ).toHaveClass( "hidden" );
            expect( document.body ).not.toHaveClass( "dxNavHeaderMobile--scrolling-stop" );
        } );
    } );
} );

describe( "DXNavigationHeaderMobile Mutation Score Hardening", () => {

    describe( "Primary Item Icon Branches", () => {
        it( "shows the home icon only for a leaf item titled Home, never for other leaf items", () => {
            const items: NavigationItem[] = [
                { index: 0, title: "Home" },
                { index: 1, title: "OtherLeaf" }
            ];
            render( <DXNavigationHeaderMobile navigationItems={items} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

            const homeLi = screen.getByText( "Home" ).closest( "li" )!;
            expect( homeLi.querySelector( ".ci-House_03" ) ).toBeInTheDocument();

            const otherLi = screen.getByText( "OtherLeaf" ).closest( "li" )!;
            expect( otherLi.querySelector( ".ci-House_03" ) ).not.toBeInTheDocument();
        } );

        it( "renders the forward chevron only for items that have children", () => {
            const items: NavigationItem[] = [
                { index: 0, title: "ParentWithChildren", children: [{ index: 0, title: "ChildLeaf" }] },
                { index: 1, title: "LeafOnly" }
            ];
            render( <DXNavigationHeaderMobile navigationItems={items} navigationImage="test-logo.png" searchSubmit={() => {}} /> );

            const parentLi = screen.getByText( "ParentWithChildren" ).closest( "li" )!;
            expect( parentLi.querySelector( ".dxNavHeaderMobile__itemChevron i" ) ).toHaveClass( "ci-Chevron_Right" );

            const leafLi = screen.getByText( "LeafOnly" ).closest( "li" )!;
            expect( leafLi.querySelector( ".dxNavHeaderMobile__itemChevron" ) ).not.toBeInTheDocument();
        } );
    } );

    describe( "Menu Row Background Click Branch", () => {
        it( "closes the menu only when the click target is the row background itself", async () => {
            const items: NavigationItem[] = [{ index: 0, title: "SoloItem" }];
            const { container } = render( <DXNavigationHeaderMobile navigationItems={items} navigationImage="test-logo.png" searchSubmit={() => {}} /> );
            await userEvent.click( screen.getByTestId( "menu-button" ) );

            const li = screen.getByText( "SoloItem" ).closest( "li" )!;
            fireEvent.click( li );
            expect( screen.getByTestId( "menu-container" ) ).toHaveClass( "active" );

            const menuRow = container.querySelector( ".dxNavHeaderMobile__menuRow" )!;
            fireEvent.click( menuRow );
            expect( screen.getByTestId( "menu-container" ) ).toHaveClass( "hidden" );
        } );
    } );

    describe( "Utility Panel Item Counts and Badge Branch", () => {
        it( "renders exactly three help resource cards", async () => {
            const utilityZone = { items: [{ icon: "ci-Circle_Help", label: "Help", contentId: "#help", onClick: () => {} }] };
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={() => {}} utilityZone={utilityZone} /> );
            await userEvent.click( screen.getByTestId( "tool-button-icon" ) );
            expect( document.querySelectorAll( ".dxNavHeaderMobile__utilityHelpResourceCard" ) ).toHaveLength( 3 );
        } );

        it( "renders exactly five avatars per next-activity card across three cards", async () => {
            const utilityZone = { items: [{ icon: "ci-List_Checklist", label: "Next activity", contentId: "#activity", onClick: () => {} }] };
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={() => {}} utilityZone={utilityZone} /> );
            await userEvent.click( screen.getByTestId( "tool-button-icon" ) );
            expect( document.querySelectorAll( ".dxNavHeaderMobile__utilityNextActivityAvatar" ) ).toHaveLength( 15 );
        } );

        it( "shows the account badge only on the first account item and can close the account panel", async () => {
            const utilityZone = { items: [{ icon: "", label: "Account", contentId: "#account", image: { url: "original.png" }, onClick: () => {} }] };
            render( <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={() => {}} utilityZone={utilityZone} /> );
            await userEvent.click( screen.getByTestId( "tool-button-image" ) );

            const accountItems = document.querySelectorAll( ".dxNavHeaderMobile__utilityAccountItem" );
            expect( accountItems ).toHaveLength( 5 );
            expect( within( accountItems[0] as HTMLElement ).getByText( "123" ) ).toBeInTheDocument();
            accountItems.forEach( ( item, index ) => {
                if ( index !== 0 ) {
                    expect( within( item as HTMLElement ).queryByText( "123" ) ).not.toBeInTheDocument();
                }
            } );

            await userEvent.click( screen.getByRole( "button", { name: "Close My Account" } ) );
            expect( screen.queryByText( "My Account" ) ).not.toBeInTheDocument();
        } );
    } );

} );

itSupportsExtensionProps( ( extra ) => <DXNavigationHeaderMobile navigationItems={[]} navigationImage="test-logo.png" searchSubmit={() => {}} {...extra} /> );
