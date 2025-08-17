import { reviewsData } from "./data.js";

const feedHtml = document.getElementById("reviews-feed")
const movieTitleInput = document.getElementById("movie-title-input")
const reviewInput = document.getElementById("review-input")
const postReviewBtn = document.getElementById("submit-review")


document.addEventListener("click",function(e){
    if(e.target.dataset.like){
        handleLikeClick(e.target.dataset.like);
    }else if(e.target.dataset.helpful){
        handleHelpfulClick(e.target.dataset.helpful)
    }else if(e.target.dataset.comments){
        handleCommentClick(e.target.dataset.comments)
    }else if(e.target.dataset.rating){
      console.log(e.target.dataset.rating)
      handleRatingClick(e.target.dataset.rating)
    }
})

let selectedRating = 0 ;

function handleRatingClick(rating){
    const stars = document.querySelectorAll(".star")
    stars.forEach(function(star) {
    star.classList.remove("active");
    });  
    stars.forEach((star,index) =>{
      if(index<rating){
        star.classList.add("active")
      }
    })
    selectedRating = rating
}

function handleCommentClick(commentId){
  document.getElementById(`comments-${commentId}`).classList.toggle("hidden");
}


function handleHelpfulClick(helfulId){
  const targetreviewObj = reviewsData.filter(function(review){
    return review.id === helfulId ;
  })[0];
  console.log(targetreviewObj);

    if (targetreviewObj.isHelpful) {
    targetreviewObj.isHelpful = false;
    targetreviewObj.helpful--;
  } else {
    targetreviewObj.isHelpful = true;
    targetreviewObj.helpful++;
  }
  render();
}

function handleLikeClick(likeId) {
  const targetreviewObj = reviewsData.filter(function (review){
    return review.id === likeId;
  })[0];
  console.log(targetreviewObj);

  if (targetreviewObj.isLiked) {
    targetreviewObj.isLiked = false;
    targetreviewObj.likes--;
  } else {
    targetreviewObj.isLiked = true;
    targetreviewObj.likes++;
  }
  render();
}



postReviewBtn.addEventListener("click", postReviewBtnClick);

function postReviewBtnClick(){
  const newReview ={
    id: "4",
      movieTitle: movieTitleInput.value ,
      reviewerName: "You 👍",
      reviewerAvatar: "./images/irfan.avif",
      rating: selectedRating ,
      reviewText: reviewInput.value ,
      likes: 0,
      helpful: 0,
      isLiked: false,
      isHelpful: false,
      comments: []
  };
  reviewsData.unshift(newReview);
  render()
  movieTitleInput.value =""
  reviewInput.value= ""
  newReview.rating = 0 ;
  document.querySelectorAll(".star").forEach(function(star){
    star.classList.remove("active");
  })
  
}


function generateStarsHtml(rating) {
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        let starClass;
        if (i <= rating) {
            starClass = 'rating-star';
        } else {
            starClass = 'empty';
        }
        starsHtml += `<i class="fas fa-star star ${starClass}" data-rating="${i}"></i>`;
    }
    return starsHtml;
}

function getFeedHtml(){
    let feedHtml =""
    
    reviewsData.forEach(function(review){

    let likeIconClass = "";
    let helpFulIconClass = "";

    if (review.isLiked) {
      likeIconClass = "liked";
    } else {
      likeIconClass = "";
    }

    if (review.isHelpful) {
      helpFulIconClass = "helpful";
    } else {
      helpFulIconClass = "";
    }


    let commentsHtml =""

    if(review.comments.length >0){
      review.comments.forEach(function(comment){
        commentsHtml += `<div class="comments-section" >
        <div class="comment">
        <div class="comment-author">${comment.author}</div>
        <div class="comment-text">${comment.text}</div>
        </div>
        </div>`
      });
    }


             feedHtml += `<div class="review-card">
             <div class="review-header">
             <img class="reviewer-avatar" src="${review.reviewerAvatar}">
             <div class="reviewer-info">
             <h3>${review.reviewerName}</h3>
             <div class="movie-title">${review.movieTitle}</div>
             </div>
             </div>

             <div class="rating-display">
                    ${generateStarsHtml(review.rating)}
             </div>
             <div class="review-text">${review.reviewText}</div>
             <div class="review-actions">
             <button class="action-btn ${likeIconClass}" data-like="${review.id}"><i class="fas fa-heart"></i> ${review.likes}</button>
             <button class="action-btn ${helpFulIconClass}" data-helpful="${review.id}"><i class="fas fa-thumbs-up"></i> ${review.helpful}</button>
             <button class="action-btn" data-comments="${review.id}"><i class="fas fa-comment"></i> ${review.comments.length}</button>
             </div>
             <div class="hidden" id="comments-${review.id}">
             ${commentsHtml}
             </div>
             </div>
            `
          }) 
   return feedHtml ;
}

function render(){
    feedHtml.innerHTML = getFeedHtml()
}

render() 