import React from 'react'
import fb from "../assets/fb.webp";
import illu from "../assets/atg_illustration.png";

const Createac = ({ setActiveComponent }) => {
    return (
        <div onClick={e => e.stopPropagation()}>
            <div className='sign-horizon-div  '>
                <div className='horizontal '>
                    Let's learn, share & inspire each other with our passion for computer engineering. Sign up now 🤘🏼
                </div>

                <div className='container d-md-flex d-md-block '>
                    <div>

                        <div className="sign-top d-flex justify-content-between p-2 ">
                            <div className="welcome">
                                Create Account

                            </div>
                            <div className="cross">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10 0C4.47 0 0 4.47 0 10C0 15.53 4.47 20 10 20C15.53 20 20 15.53 20 10C20 4.47 15.53 0 10 0ZM15 13.59L13.59 15L10 11.41L6.41 15L5 13.59L8.59 10L5 6.41L6.41 5L10 8.59L13.59 5L15 6.41L11.41 10L15 13.59Z" fill="#212529" />
                                </svg>

                            </div>
                        </div>
                        <div className="sign-up-mid ">
                            <div className=" name a-btn d-flex">
                                <div className="common fname">First name</div>
                                <div className="common lname">Last Name</div>
                            </div>
                            <div className="common email a-btn email-btn ">Email</div>
                            <div className="common password a-btn pass-btn d-flex justify-content-between"><span className='pass-span'>Password</span> <span className='eye'><svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M0.666687 5C1.82002 2.07333 4.66669 0 8.00002 0C11.3334 0 14.18 2.07333 15.3334 5C14.18 7.92667 11.3334 10 8.00002 10C4.66669 10 1.82002 7.92667 0.666687 5ZM13.88 5C12.78 2.75333 10.5267 1.33333 8.00002 1.33333C5.47336 1.33333 3.22002 2.75333 2.12002 5C3.22002 7.24666 5.47336 8.66666 8.00002 8.66666C10.5267 8.66666 12.78 7.24666 13.88 5ZM8.00003 3.33333C8.92003 3.33333 9.66669 4.08 9.66669 5C9.66669 5.92 8.92003 6.66666 8.00003 6.66666C7.08003 6.66666 6.33336 5.92 6.33336 5C6.33336 4.08 7.08003 3.33333 8.00003 3.33333ZM5.00002 5C5.00002 3.34667 6.34668 2 8.00002 2C9.65335 2 11 3.34667 11 5C11 6.65333 9.65335 8 8.00002 8C6.34668 8 5.00002 6.65333 5.00002 5Z" fill="#8A8A8A" />
                            </svg>
                            </span></div>
                            <div className="common confirm a-btn">
                                Confirm Password
                            </div>
                        </div>
                        <div className="sign-mid-mid d-flex justify-content-around ">
                            <div className="signin"><button className=' signin-btn p-1 p-md-2 ps-5 pe-5 rounded-5 '>Create Account</button></div>
                            <div className="or-create nav-underline  d-block d-md-none  ">Or SignIn</div>
                        </div>
                        <div className="sign-down ">
                            <div className="fb"><button className='sign-btn2'>
                                <span className='img-spn'>

                                    <img className='fbimg' src={fb} alt="My Image" />


                                </span>
                                <span>Continue with Facebook</span></button>
                            </div>
                            <div className="ggl"><button className='sign-btn2'><span className='img-spn'> <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_1_559)">
                                    <path d="M3.54594 9.66899L2.989 11.7481L0.953406 11.7912C0.345063 10.6628 0 9.37186 0 7.99999C0 6.67339 0.322625 5.42239 0.8945 4.32086H0.894938L2.70719 4.65311L3.50106 6.45449C3.33491 6.93889 3.24434 7.45889 3.24434 7.99999C3.24441 8.58724 3.35078 9.14989 3.54594 9.66899Z" fill="#FBBB00" />
                                    <path d="M15.8602 6.50562C15.9521 6.98955 16 7.48933 16 8.00012C16 8.57287 15.9398 9.13155 15.8251 9.67046C15.4357 11.5043 14.4181 13.1056 13.0084 14.2388L13.008 14.2384L10.7253 14.1219L10.4023 12.1052C11.3377 11.5566 12.0687 10.6981 12.4537 9.67046H8.1759V6.50562H12.5161H15.8602Z" fill="#518EF8" />
                                    <path d="M13.0081 14.2381L13.0086 14.2385C11.6376 15.3405 9.89602 15.9999 8.00021 15.9999C4.95361 15.9999 2.30483 14.297 0.953613 11.7911L3.54614 9.66888C4.22174 11.4719 5.96108 12.7555 8.00021 12.7555C8.87668 12.7555 9.6978 12.5185 10.4024 12.1049L13.0081 14.2381Z" fill="#28B446" />
                                    <path d="M13.1064 1.84175L10.5148 3.9635C9.78553 3.50769 8.92353 3.24438 8.00003 3.24438C5.91475 3.24438 4.14288 4.58678 3.50113 6.4545L0.894969 4.32088H0.894531C2.22597 1.75384 4.90816 0 8.00003 0C9.94112 0 11.7209 0.691438 13.1064 1.84175Z" fill="#F14336" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_1_559">
                                        <rect width="16" height="16" fill="white" />
                                    </clipPath>
                                </defs>
                            </svg></span><span>Continue With google</span>

                            </button></div>
                        </div>
                        <div className="last-text">
                            By signing up, you agree to our Terms & conditions, Privacy policy
                        </div>
                    </div>
                    <div className="sign-right-div  d-md-block d-none ">
                        <div className="sign-right-div-top switch-link" onClick={() => setActiveComponent("signin")}>Already have an account?<span className='in-clr'> Sign In </span></div>
                        <div className="sign-right-div-mid"><img src={illu} alt="" />
                        </div>
                        <div className="sign-right-div-end">By signing up, you agree to our Terms & conditions, Privacy policy</div>

                    </div>

                </div>
            </div>

        </div>
    )
}

export default Createac