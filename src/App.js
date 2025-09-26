import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './component/Navbar';
import FirstSection from './component/FirstSection';
import MidNav from './component/MidNav';
import Location from './component/Location';
import first from "./assets/first.jpg";
import user1 from "./assets/user1.jpg";
import Post from './component/Post';
import second from "./assets/second.jpg"
import third from "./assets/third.jpg"
import fourth from "./assets/fourth.jpg"

import user3 from "./assets/user3.jpg";
import user4 from "./assets/user4.jpg";
import user2 from "./assets/user2.jpg";
import SignIn from './component/SignIn';
import Createac from './component/Createac';
import React, { useState } from "react";


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [hasJoined, setHasJoined] =   useState(false);
  const [activeComponent, setActiveComponent] = useState(null);

  return (
    <>
      <div>
        <Navbar isLoggedIn={isLoggedIn} setActiveComponent={setActiveComponent} />
        <div className="sec d-sm-none">
          <div className="later d-flex d-sm-none">

            {isLoggedIn && (
              <>
                {!hasJoined ?
                  (<div className="join">
                    <button className='join-btn'>Join Group</button>
                  </div>
                  ) : (
                    <>
                      <div className="arrow z-3">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M16 7H3.83L9.42 1.41L8 0L0 8L8 16L9.41 14.59L3.83 9H16V7Z" fill="white" />
                        </svg>

                      </div>

                      <div className="leave">
                        <button className='leave-btn'>Leave Group</button>
                      </div>
                    </>
                  )}
              </>

            )}

            <div className="edit-btn">
              <svg className='pen z-3' width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M14.6588 0C14.4088 0 14.1488 0.1 13.9588 0.29L12.1288 2.12L15.8788 5.87L17.7088 4.04C18.0988 3.65 18.0988 3.02 17.7088 2.63L15.3688 0.29C15.1688 0.09 14.9188 0 14.6588 0ZM11.0588 6.02L11.9788 6.94L2.91878 16H1.99878V15.08L11.0588 6.02ZM-0.0012207 14.25L11.0588 3.19L14.8088 6.94L3.74878 18H-0.0012207V14.25Z" fill="white" />
              </svg>


            </div>
          </div>
        </div>

        <FirstSection />
        <div className="later d-sm-none d-flex d-block justify-content-between p-2">
          <div className="top-left fw-bold">Posts(368)</div>
          <div className="top-right "><button className='fltr'><span>Filter: All</span><span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.83325 8.33337L9.99992 12.5L14.1666 8.33337H5.83325Z" fill="#212529" />
            </svg>

          </span></button></div>
        </div>

        <div className="border border-1 m-4 border-white d-md-block d-none"></div>

        <MidNav isLoggedIn={isLoggedIn} hasJoined={hasJoined} />

        {/* mid-container */}
        <div className="mid-container row gap-5 justify-content-between d-flex m-lg-0 ">

          {/* //postcontainer */}
          <div className="post-container col-12 col-lg-7  p-0 d-flex flex-column gap-2">
            {/* post1 */}
            <Post

              img={second}
              section="✍️ Article"
              heading="What if famous brands had
                            regular fonts? Meet
                            RegulaBrands!"
              subheading="I’ve worked in UX for the better part of a decade. From now on, I
                        plan to rei…"
              // date="Mon, 22 Sep"
              // company="Company A"
              // location="Delhi, India"
              // btnText="View Website"
              userImg={user1}
              userName="Sarthak Kamra"
              views={1.4}
            />
            {/* post2 */}
            <Post
              img={third}
              section="🔬️ Education"
              heading="Tax Benefits for Investment under National Pension Scheme launched by Government"
              subheading="I’ve worked in UX for the better part of a decade. From now on, I plan to rei…"
              // date="Mon, 22 Sep"
              // company="Company A"
              // location="Delhi, India"
              // btnText="View Website"
              userImg={user2}
              userName="Sarah West"
              views={1.4}
            />
            {/* post3 */}
            <Post
              btn_color="red"
              img={fourth}
              section="🗓️ Meetup"
              heading="Finance & Investment Elite Social Mixer @Lujiazui"

              date="Fri, 12 Oct, 2018"
              // company="Company A"
              location="Ahmedabad, India"
              btnText="View Website"
              userImg={user3}
              userName="Ronal Jones"
              views={1.4}
            />
            {/* post4 */}
            <Post
              btn_color="green"
              section="💼️ Job"
              heading="Software Developer"
              company="Innovaccer Analytics Private Ltd."
              location="Noida, India"
              btnText="Apply on Timesjobs"
              userImg={user4}
              userName="Joseph Gray"
              views={1.4}
            />



          </div>

          {/* location-container */}

          <Location isLoggedIn={isLoggedIn} hasJoined={hasJoined} />


          {activeComponent && (
            <div
              className="overlay"
              onClick={() => setActiveComponent(null)}
            >
              {activeComponent === "signin" && <SignIn setActiveComponent={setActiveComponent} />}
              {activeComponent === "create" && <Createac setActiveComponent={setActiveComponent} />}
            </div>
          )}

        </div>

      </div>
    </>
  );
}

export default App;







