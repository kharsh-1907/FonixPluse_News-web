import React from 'react'


const handelscroll = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
const Topscroll = () => {
    return (
        <div>
            <button  style={{ position: "fixed", borderRadius: "100%", opacity: "100%", bottom: "25px", right: "15px",zIndex:"1" }} onClick={handelscroll}>
                <svg xmlns="http://www.w3.org/2000/svg" height="29px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M440-160v-487L216-423l-56-57 320-320 320 320-56 57-224-224v487h-80Z" /></svg>
            </button>
        </div>
    )
}

export default Topscroll
