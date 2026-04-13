function Navbar() {
    return (
        <div class="navbar">
            <div class="navbar__s1">
                <h1 class="navbar__s1__title"> Udemy</h1>
            </div>
            <div class="navbar__s2">
                <i class="fa-solid fa-magnifying-glass" style={{color: "rgba(7, 7, 7, 1.00)"}}></i>
                <input class="navbar__s2__input" placeholder="Search here for anything Tech , Buasiness , Art...."></input>
            </div>
            <div class="navbar__s3">
                <p>Courses</p>
                <div class="mylearning">
                    <p>My Learning</p>
                    <p class="mylearning__popup">No courses purchased</p>
                </div>
                <i class="fa-solid fa-cart-shopping" style={{color: "rgba(7, 7, 7, 1.00)"}}></i>
                <i class="fa-solid fa-bell" style={{color:" rgba(7, 7, 7, 1.00)"}}></i>
                <i class="fa-solid fa-user" style={{color: "rgba(7, 7, 7, 1.00)"}}></i>
            </div>
        </div>
    )
}
export default Navbar