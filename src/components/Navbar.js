function Navbar() {
    return (<div class="navbar">
        <div class="navbar-s1">
            <h1 class="navbar-s1__title">Udemy</h1>
        </div>

        <div class="navbar-s2">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="search" placeholder="Search for anything here. business, arts, tech, etc."></input>
        </div>

        <div class="navbar-s3">
            <p>Courses</p>
             <div class="mylearning">
                <p>My Learning</p>
                <div class="mylearning__popup">
                    <p>You did not have purchased any courses yet.</p>
                </div>
             </div>
            <div class="navbar-s3__icons">
                <i class="fa-solid fa-cart-shopping"></i>
                <i class="fa-solid fa-bell"></i>
                <i class="fa-solid fa-user"></i>
            </div>
        </div>

        <div class="navbar-s4">
            <i class="fa-solid fa-bars"></i>
        </div>
    </div>);
}

export default Navbar;