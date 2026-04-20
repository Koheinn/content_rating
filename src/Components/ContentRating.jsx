import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
    constructor() {
        super();
        this.state = {
            likes: 0,
            dislikes: 0,
            totalRatings: 0
        };
    }

    handleLike = () => {
        this.setState((prevState) => ({
            likes: prevState.likes + 1,
            totalRatings: prevState.totalRatings + 1
        }));
    };

    handleDislike = () => {
        this.setState((prevState) => ({
            dislikes: prevState.dislikes + 1,
            totalRatings: prevState.totalRatings + 1
        }));
    };

    render() {
        return (
            <>
                <div className='content-rating'>
                    <p>
                        In today’s fast-paced digital world, the way we consume content has changed dramatically...
                    </p>

                    <div className='rating-buttons'>
                        <button className="like-button" onClick={this.handleLike}>
                            Like ({this.state.likes})
                        </button>

                        <button className="dislike-button" onClick={this.handleDislike}>
                            Dislike ({this.state.dislikes})
                        </button>
                    </div>

                    {/* Display total ratings */}
                    <p>Total Ratings: {this.state.totalRatings}</p>

                </div>
            </>
        );
    }
}

export default ContentRating;