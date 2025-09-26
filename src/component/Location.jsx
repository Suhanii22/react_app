import React from 'react'
import grp1 from "../assets/grp1.jpg"
import grp2 from "../assets/grp2.jpg"
import grp3 from "../assets/grp3.jpg"
import grp4 from "../assets/grp4.jpg"


const Location = ({ isLoggedIn, hasJoined }) => {
    return (
        <>

            <div className="location-container col-lg-3 d-none ms-4 ps-4 d-lg-block">

                <div className="location-info d-flex">
                    <span className="me-2">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_1_842)">
                                <path
                                    d="M9 1.5C6.0975 1.5 3.75 3.8475 3.75 6.75C3.75 10.6875 9 16.5 9 16.5C9 16.5 14.25 10.6875 14.25 6.75C14.25 3.8475 11.9025 1.5 9 1.5ZM5.25 6.75C5.25 4.68 6.93 3 9 3C11.07 3 12.75 4.68 12.75 6.75C12.75 8.91 10.59 12.1425 9 14.16C7.44 12.1575 5.25 8.8875 5.25 6.75Z"
                                    fill="black"
                                />
                                <path
                                    d="M9 8.625C10.0355 8.625 10.875 7.78553 10.875 6.75C10.875 5.71447 10.0355 4.875 9 4.875C7.96447 4.875 7.125 5.71447 7.125 6.75C7.125 7.78553 7.96447 8.625 9 8.625Z"
                                    fill="black"
                                />
                            </g>
                            <defs>
                                <clipPath id="clip0_1_842">
                                    <rect width="18" height="18" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                    </span>
                    <span className="location">Noida,India</span>
                    <span>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_1_848)">
                                <path
                                    d="M2.5 14.375V17.5H5.625L14.8417 8.28334L11.7167 5.15834L2.5 14.375ZM17.2583 5.86667C17.5833 5.54167 17.5833 5.01667 17.2583 4.69167L15.3083 2.74167C14.9833 2.41667 14.4583 2.41667 14.1333 2.74167L12.6083 4.26667L15.7333 7.39167L17.2583 5.86667Z"
                                    fill="black"
                                />
                            </g>
                            <defs>
                                <clipPath id="clip0_1_848">
                                    <rect width="20" height="20" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                    </span>
                </div>

                <div className="location-line border border-1 mb-5"></div>

                <div className="location-below-text d-flex">
                    <span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g opacity="0.5" clipPath="url(#clip0_1_853)">
                                <path
                                    d="M7.33337 10H8.66671V11.3334H7.33337V10ZM7.33337 4.66671H8.66671V8.66671H7.33337V4.66671ZM7.99337 1.33337C4.31337 1.33337 1.33337 4.32004 1.33337 8.00004C1.33337 11.68 4.31337 14.6667 7.99337 14.6667C11.68 14.6667 14.6667 11.68 14.6667 8.00004C14.6667 4.32004 11.68 1.33337 7.99337 1.33337ZM8.00004 13.3334C5.05337 13.3334 2.66671 10.9467 2.66671 8.00004C2.66671 5.05337 5.05337 2.66671 8.00004 2.66671C10.9467 2.66671 13.3334 5.05337 13.3334 8.00004C13.3334 10.9467 10.9467 13.3334 8.00004 13.3334Z"
                                    fill="black"
                                />
                            </g>
                            <defs>
                                <clipPath id="clip0_1_853">
                                    <rect width="16" height="16" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                    </span>
                    <span className="ps-2">
                        Your location will help us serve better and extend a personalised experience.
                    </span>
                </div>


           {isLoggedIn && (     
                <div className="grp-container d-md-block d-none pt-4 mt-4">
                    <div className="head">
                        <span className='pe-1'><svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_1_1263)">
                                <path opacity="0.3" d="M15.75 9V7.5H9L10.005 3.495L6.75 6.75V14.25H13.5L15.75 9Z" fill="black" />
                                <path d="M6.75 15.75H13.5C14.1225 15.75 14.655 15.375 14.88 14.835L17.145 9.5475C17.2125 9.375 17.25 9.195 17.25 9V7.5C17.25 6.675 16.575 6 15.75 6H11.0175L11.73 2.5725L11.7525 2.3325C11.7525 2.025 11.625 1.74 11.4225 1.5375L10.6275 0.75L5.685 5.6925C5.415 5.9625 5.25 6.3375 5.25 6.75V14.25C5.25 15.075 5.925 15.75 6.75 15.75ZM6.75 6.75L10.005 3.495L9 7.5H15.75V9L13.5 14.25H6.75V6.75ZM0.75 6.75H3.75V15.75H0.75V6.75Z" fill="black" />
                            </g>
                            <defs>
                                <clipPath id="clip0_1_1263">
                                    <rect width="18" height="18" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                        </span>RECMMENDED GROUPS
                    </div>
                    <div className="grps pt-3">
                        <div className="grp">
                            <span>
                                <span className='grp-pic'>
                                    <img className='grp-profile' src={grp1} alt="" />
                                </span>
                                <span className="grp-name ps-2">
                                    Leisure
                                </span></span>
                            <span className="follow mt-2">Follow</span>
                        </div>
                        <div className="grp">
                            <span>
                                <span className='grp-pic'>
                                    <img className='grp-profile' src={grp2} alt="" />
                                </span>
                                <span className="grp-name ps-2">
                                    Activism
                                </span></span>
                            <span className="follow mt-2">Follow</span>
                        </div>
                        <div className="grp">
                            <span>
                                <span className='grp-pic'>
                                    <img className='grp-profile' src={grp3} alt="" />
                                </span>
                                <span className="grp-name ps-2">
                                    MBA
                                </span></span>
                            <span className="follow mt-2">Follow</span>
                        </div>
                        <div className="grp">
                            <span>
                                <span className='grp-pic'>
                                    <img className='grp-profile' src={grp4} alt="" />
                                </span>
                                <span className="grp-name ps-2">
                                    Philosophy
                                </span></span>
                            <span className="follow mt-2">Follow</span>
                        </div>
                    </div>
                </div>
           )}

            </div>

        </>

    )
}

export default Location