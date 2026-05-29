import { useContext } from "react";
import CurrentUserContext from "@contexts/CurrentUserContext.js";

export default function Card(props) {
    const { currentUser } = useContext(CurrentUserContext);
    const { name, link, likes = [] } = props.card;
    const { handleCardClick, onCardLike, handleTrashClick } = props;
    const isLiked = likes.some((like) => {
        const likeId = typeof like === "string" ? like : like._id;
        return likeId === currentUser._id;
    });
    const cardLikeButtonClassName = `main__button main__button_like ${isLiked ? 'main__button_like_active' : ''}`;
    const imageComponent = {
        ...props.card,
        isLiked,
    };

    async function handleLikeClick(card) {
       try {
            await onCardLike(card);
       } catch (error) {
            console.log(error);
       }
    }

    return ( 
        <li className="main__gallery-card">
          <img className="main__gallery-image" src={link} alt={name} onClick={() => handleCardClick(imageComponent)} />
          <button aria-label="Delete card" type="button" className="main__button main__button_trash" onClick={() => handleTrashClick(imageComponent)}/>
          <div className="main__gallery-content">
            <p className="main__gallery-paragraph">{name}</p>
            <button aria-label="Like card" type="button" className={cardLikeButtonClassName} onClick={() => handleLikeClick(imageComponent)} />
          </div>
        </li>
    )
}
