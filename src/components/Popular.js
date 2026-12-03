import photo1 from "../assets/images/photo1.jpeg"
import photo2 from "../assets/images/photo2.jpeg"
import photo3 from "../assets/images/photo3.jpeg"
import photo4 from "../assets/images/photo4.jpeg"

function Popular() {
    return (
        <div class="popular">
        <h1 class="popular__title">Most Popular</h1>
        <p>Pick the Best Fit</p>
        <div class="popular__container">
            <div class="course-card">
                <img src={photo1}></img>
                <h3>2023 Python Data Visualization Masterclass</h3>
                <p>Col Denny</p>
                <p>4.8 ⭐⭐⭐</p>
                <p>449<del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={photo2}></img>
                <h3>Web development Bootcamp 2023 | Advance</h3>
                <p>Col Denny</p>
                <p>3.2 ⭐⭐⭐</p>
                <p>449<del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={photo3}></img>
                <h3>Master UI/UX Designing with Figma</h3>
                <p>Col Denny</p>
                <p>4.9 ⭐⭐⭐</p>
                <p>449<del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={photo4}></img>
                <h3>Basic to Advance Java Core Training</h3>
                <p>Col Denny</p>
                <p>4.9 ⭐⭐⭐</p>
                <p>449<del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={photo1}></img>
                <h3>2023 Python Data Visualization Masterclass</h3>
                <p>Col Denny</p>
                <p>4.8 ⭐⭐⭐</p>
                <p>449<del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={photo2}></img>
                <h3>Web development Bootcamp 2023 | Advance</h3>
                <p>Col Denny</p>
                <p>3.2 ⭐⭐⭐</p>
                <p>449<del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={photo3}></img>
                <h3>Master UI/UX Designing with Figma</h3>
                <p>Col Denny</p>
                <p>4.9 ⭐⭐⭐</p>
                <p>449<del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={photo4}></img>
                <h3>Basic to Advance Java Core Training</h3>
                <p>Col Denny</p>
                <p>4.9 ⭐⭐⭐</p>
                <p>449<del>1999</del></p>
            </div>
        </div>
    </div>
    );
}

export default Popular;