import "./CustomerReviews.css";
import reviews from "../assets/reviews";
function CustomerReviews() {
    return (
        <section id="reviews">
            <h1>Customers Reviews</h1>
            <p>Look what our previous customers said about us</p>
            <div id="reviews-container-grid">
                {
                    reviews.map((review, index) => {
                        return <div className="review-card" key={index} id={`review-card-${index}`}>
                            <div className="customer-img">
                                <img src={review.image} alt={review.name} />
                            </div>
                            <div className="customer-role">
                                <h4>{review.role}</h4>
                            </div>
                            <div className="customer-comment">
                                <p>{review.comment}</p>
                            </div>
                            <div className="customer-name">
                                <span>~{review.name}</span>
                            </div>
                        </div>
                    })
                }
            </div>
        </section>
    )
}

export default CustomerReviews;