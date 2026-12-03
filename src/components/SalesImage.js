import salesImage from "../assets/images/saleimg.jpeg";

function SalesImage() {
    return (
        <div class="sales-image">
            <img src={salesImage} alt="sale image"></img>
            <div class="sale-image__offer">
                <h2>Udemy Flash Sale! 24 hours to save.</h2>
                <p>Get the top Courses for just 499. Just one day to save but a lifetime to learn.</p>
            </div>
        </div>
    );
}

export default SalesImage;