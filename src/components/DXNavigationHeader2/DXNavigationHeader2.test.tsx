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

import React from "react";
import '@testing-library/jest-dom';
import { render } from "@testing-library/react";
import DXNavigationHeader2 from "./DXNavigationHeader2";
import { NavigationHeader2Args } from "./DXNavigationHeader2.stories";
import { itSupportsExtensionProps } from "../../testUtils/extensionContract";

test( "Test if the Navigation Header renders the Portal Logo component", () => {
    render( <DXNavigationHeader2 {...NavigationHeader2Args} /> );
    let container = document.getElementsByClassName( "dxPortalLogos" )[0];
    expect( container ).not.toBeNull;
} );

test( "Test if the Navigation Header renders the SearchInput component", () => {
    render( <DXNavigationHeader2 {...NavigationHeader2Args} /> );
    let container = document.getElementsByClassName( "dxSearchInput" )[0];
    expect( container ).not.toBeNull;
} );

test( "Test if the Navigation Header renders the Utility Zone component", () => {
    render( <DXNavigationHeader2 {...NavigationHeader2Args} /> );
    let container = document.getElementsByClassName( "dxUtilityZone" )[0];
    expect( container ).not.toBeNull;
    expect( document.querySelector( ".dxUtilityZone__overlay" ) ).toBeNull();
} );

test( "Test if the Navigation Header renders the Mega Menu component", () => {
    render( <DXNavigationHeader2 {...NavigationHeader2Args} /> );
    let container = document.getElementsByClassName( "dxMegaMenu" )[0];
    expect( container ).not.toBeNull;
} );

test( "Test if the Navigation Header renders the My Next meeting component", () => {
    render( <DXNavigationHeader2 {...NavigationHeader2Args} /> );
    let container = document.getElementsByClassName( "dxMyNextMeeting" )[0];
    expect( container ).not.toBeNull;
} );

test( "Test if the Navigation Header renders the Drawer component", () => {
    render( <DXNavigationHeader2 {...NavigationHeader2Args} /> );
    let container = document.getElementsByClassName( "dxDrawerMenu" )[0];
    expect( container ).not.toBeNull;
} );

test( "does not render optional desktop search and meeting content when omitted", () => {
    render( <DXNavigationHeader2
        {...NavigationHeader2Args}
        searchInput={undefined}
        nextMeeting={undefined}
    /> );

    expect( document.querySelector( ".dxSearchInput" ) ).toBeNull();
    expect( document.querySelector( ".dxMyNextMeeting" ) ).toBeNull();
} );

test( "renders the desktop header on mobile without embedding a mobile header", () => {
    const originalMatchMedia = window.matchMedia;
    const matchMedia = jest.fn().mockReturnValue( {
        matches: true,
        media: "(max-width: 768px)",
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
    } );
    Object.defineProperty( window, "matchMedia", { configurable: true, value: matchMedia } );
    const { unmount, container } = render( <DXNavigationHeader2 {...NavigationHeader2Args} /> );

    try {
        expect( container.querySelector( ".dxNavigationHeader2" ) ).toBeInTheDocument();
        expect( container.querySelector( ".dxSearchInput" ) ).toBeInTheDocument();
        expect( container.querySelector( ".dxMegaMenu" ) ).toBeInTheDocument();
        expect( container.querySelector( ".dxNavHeaderMobile" ) ).toBeNull();
    } finally {
        unmount();
        Object.defineProperty( window, "matchMedia", { configurable: true, value: originalMatchMedia } );
    }
} );

describe( "DXNavigationHeader2 extension props", () => {
    itSupportsExtensionProps( ( extra ) => <DXNavigationHeader2 {...NavigationHeader2Args} {...extra} /> );
} );
