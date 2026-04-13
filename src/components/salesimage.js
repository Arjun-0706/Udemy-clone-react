import Saleimg from "../asserts/saleimage.png"
function Salesimage() {
    return (
        <div class="saleimage">
            <img src={Saleimg} alt="null"></img>
            <div class="saleimage__offer">
                <h2>Udemy save big sale !!!</h2>
                <p>Get top courses for under 499. 24 hours to go.</p>

            </div>
        </div>
    )
}
export default Salesimage