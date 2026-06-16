import { useContext, useState } from "react";
import { assets } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../context/StoreContext";
import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";

import "./index.css";

const FoodItems = (props) => {
  const { addToCart, removeFromCart, cartItems, apiUrl } =
    useContext(StoreContext);
  const [open, setOpen] = useState(false);

  const { eachFoodItem } = props;
  const { _id, name, price, description, image, ingredients } = eachFoodItem;

  const handleOpenModal = () => setOpen(true);

  const handleCloseModal = () => setOpen(false);

  return (
    <div className="each-food-item-container">
      <div className="food-item-image-container">
        <img
          className="food-item-image"
          src={`${apiUrl}/images/${image}`}
          alt={name}
          onClick={handleOpenModal}
        />
        <Modal
          classNames={{ modal: "dish-modal" }}
          open={open}
          onClose={handleCloseModal}
          center
        >
          <div>
            <img
              src={`${apiUrl}/images/${image}`}
              alt={name}
              className="modal-food-image"
            />
          </div>
          <div className="modal-food-details-container">
            <div className="modal-food-name-price-container">
              <div>
                <p className="food-item-name">{name}</p>
                <p className="food-item-price">₹ {price}</p>
              </div>
              <div>
                {!cartItems[_id] ? (
                  <img
                    onClick={() => addToCart(_id, eachFoodItem)}
                    className="modal-add-item-img"
                    src={assets.add_icon_white}
                    alt=""
                  />
                ) : (
                  <div className="modal-item-quantity-controller-container">
                    <img
                      className="quantity-control-img"
                      alt=""
                      src={assets.remove_icon_red}
                      onClick={() => removeFromCart(_id, eachFoodItem)}
                    />
                    <p className="quantity-count-para">{cartItems[_id]}</p>
                    <img
                      className="quantity-control-img"
                      alt=""
                      src={assets.add_icon_green}
                      onClick={() => addToCart(_id, eachFoodItem)}
                    />
                  </div>
                )}
              </div>
            </div>
            <div className="modal-food-description-container">
              <p>
                <span className="food-item-ingredients-heading">
                  Description:
                </span>{" "}
                <br />
                <span className="food-item-ingredients">{description}</span>
              </p>
              <p>
                <span className="food-item-ingredients-heading">
                  Ingredients:
                </span>{" "}
                <br />
                <span className="food-item-ingredients">{ingredients}</span>
              </p>
            </div>
          </div>
        </Modal>
        {!cartItems[_id] ? (
          <img
            onClick={() => addToCart(_id, eachFoodItem)}
            className="add-item-img"
            src={assets.add_icon_white}
            alt=""
          />
        ) : (
          <div className="item-quantity-controller-container">
            <img
              className="quantity-control-img"
              alt=""
              src={assets.remove_icon_red}
              onClick={() => removeFromCart(_id, eachFoodItem)}
            />
            <p className="quantity-count-para">{cartItems[_id]}</p>
            <img
              className="quantity-control-img"
              alt=""
              src={assets.add_icon_green}
              onClick={() => addToCart(_id, eachFoodItem)}
            />
          </div>
        )}
      </div>
      <div className="food-item-info-container">
        <div className="food-item-name-and-rating-container">
          <p className="food-item-name">{name}</p>
          <img
            className="food-item-rating"
            src={assets.rating_starts}
            alt="rating"
          />
        </div>
        <p className="food-item-description">{description}</p>
        <p className="food-item-price">₹ {price}</p>
      </div>
    </div>
  );
};

export default FoodItems;
