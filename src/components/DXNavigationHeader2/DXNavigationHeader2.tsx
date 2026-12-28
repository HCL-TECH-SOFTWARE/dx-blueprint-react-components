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
import "./DXNavigationHeader2.scss";
import DXMegaMenu, { NavigationItem } from "../DXMegaMenu/DXMegaMenu";
import { LinksProps } from "../../utilities";
import DXMyNextMeeting, { NextMeetingProps } from "../DXMyNextMeeting/DXMyNextMeeting";
import DXDrawerMenu, { DrawerMenuProps } from "../DXDrawerMenu/DXDrawerMenu";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import DXSearchInput, { SearchInputProps } from "../DXSearchInput/DXSearchInput";
import DXUtilityZone, { UtilityZoneProps } from "../DXUtilityZone/DXUtilityZone";
import DXPortalLogos, { PortalLogosProps } from "../DXPortalLogos/DXPortalLogos";
import { pickDomProps } from "../../utilities/extendable";
import { classNames } from "../../utilities/classNames";

export interface NavigationProps {
    nextMeeting?: NextMeetingProps;
    drawer?: DrawerMenuProps;
    searchInput?: SearchInputProps;
    portalLogos: PortalLogosProps;
    utilityZone: UtilityZoneProps;
    megaMenu: MegaMenuMinProps;
}

export interface MegaMenuMinProps {
    navigationItems: NavigationItem[];
    active?: number;
    menuImage?: string;
    globalLinks?: LinksProps[];
    socialLinks?: {
        url: string;
        label: string;
        iconClass?: string;
        image?: string;
    }[];
    showOverlay?: boolean;
}

/** `className`, `ref` and extra DOM props (data-*, aria-*, ...) go to the root. The props type stays loose (`any`). */
const DXNavigationHeader2 = ( props: any ) => {
    // Own props are pulled out so only DOM attributes reach the root.
    const { nextMeeting, drawer, searchInput, portalLogos, utilityZone, megaMenu, className, ref, ...rest } = props;

    return (
        <div {...pickDomProps( rest )} ref={ref} className={classNames( "dxNavigationHeader2", className )}>
            <Container className="dxNavigationHeader2__main">
                <div className="dxNavigationHeader2__header row">
                    <div className="dxNavigationHeader2__logo">
                        <DXPortalLogos {...props.portalLogos} />
                    </div>
                    <div className="dxNavigationHeader2__search">
                        {
                            props.searchInput &&
                            <DXSearchInput {...props.searchInput}></DXSearchInput>
                        }
                    </div>
                    <div className="dxNavigationHeader2__utilities">
                        <DXUtilityZone
                            {...props.utilityZone}
                            panelsContainerId="dxNavHeader2__panels"
                            showOverlay={false}
                        />
                    </div>
                </div>
                <div className="dxNavigationHeader2__floatingContainer">
                    <Row className="dxNavigationHeader2__panels" id="dxNavHeader2__panels">
                    </Row>
                    <Row className="dxNavigationHeader2__row">
                        <Col xs={8}>
                            <DXMegaMenu
                                {...props.megaMenu}
                                secondaryLevelContainerId={"secondLevelContainer"}
                                showOverlay={false}
                                showLandingCard={true}
                            ></DXMegaMenu>
                        </Col>

                        <Col xs={3} className="dxNavigationHeader2__nextMeetingContainer">
                            {
                                props.nextMeeting &&
                                <DXMyNextMeeting {...props.nextMeeting} />
                            }
                        </Col>

                        <Col onClick={() => {}} xs={1} className={"dxNavigationHeader2__drawerContainer"}>
                            <DXDrawerMenu
                                {...props.drawer}
                                showOverlay={false}
                            ></DXDrawerMenu>
                            <div id="NH-drawer-content" className="dxNavigationHeader2__drawerContent">
                                {props.drawerContent}
                            </div>
                        </Col>
                    </Row>
                    <div id="secondLevelContainer">
                    </div>
                </div>

            </Container>
        </div>
    );
};

export default DXNavigationHeader2;
