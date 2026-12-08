import React, { useState, useContext } from "react";

import ExploreMenu from "../ExploreMenu";
import FoodDisplay from "../FoodDisplay";
import { assets } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../context/StoreContext";
import Snowfall from "react-snowfall";
import { Modal } from "react-responsive-modal";
import { TailSpin } from "react-loader-spinner";

import "./index.css";

const Home = () => {
  const { food_list, apiUrl, showSpinner } = useContext(StoreContext);

  const [menuCategory, setMenuCategory] = useState("allCategories");
  const [viewMenu, setViewMenu] = useState(false);
  const [menuItems, setMenuItems] = useState({});

  const onOpenMenuHandler = () => {
    setViewMenu(true);
    let filteredMenuItems = {};
    for (let eachMenuItem of food_list) {
      if (filteredMenuItems[eachMenuItem.category]) {
        filteredMenuItems[eachMenuItem.category].push(eachMenuItem);
      } else {
        filteredMenuItems[eachMenuItem.category] = [eachMenuItem];
      }
    }
    setMenuItems(filteredMenuItems);
  };
  const onCloseMenuHandler = () => setViewMenu(false);

  return (
    <>
      <div className="home-main-container">
        {window.innerWidth >= 768 ? (
          <Snowfall snowflakeCount={100} />
        ) : (
          <Snowfall snowflakeCount={50} speed={[0.2, 1]} wind={[-0.2, 0.5]} />
        )}
        <div className="home-banner-container">
          <h2 className="home-banner-main-heading">
            Order your favourite food hereYour Favorite Food, Just a Tap Away
          </h2>
          <p className="home-banner-para">
            Hungry? Discover a world of flavors with our easy-to-use app. From
            local favorites to international delights, get the meals you love
            delivered straight to you—fast, fresh, and exactly how you want it.
          </p>
          <button
            type="button"
            className="home-view-menu-button"
            onClick={onOpenMenuHandler}
          >
            View Menu
          </button>
          <Modal
            classNames={{ modal: "menu-modal" }}
            open={viewMenu}
            onClose={onCloseMenuHandler}
            center
          >
            <div className="modal-our-menu-image-container">
              <img
                src={assets.our_menu}
                alt="Our Menu"
                className="modal-our-menu-image"
              />
            </div>
            {showSpinner ? (
              <div className="spinner-container">
                <TailSpin
                  visible={true}
                  height="50"
                  width="50"
                  color="tomato"
                  ariaLabel="tail-spin-loading"
                  radius="1"
                  wrapperStyle={{}}
                  wrapperClass=""
                />
              </div>
            ) : (
              <div className="home-modal-menu-container">
                {Object.keys(menuItems).map((eachMenuCategory) => (
                  <div key={eachMenuCategory}>
                    <h4 className="modal-menu-category-heading">
                      {eachMenuCategory}
                    </h4>
                    {menuItems[eachMenuCategory].map((eachMenuItem) => (
                      <div
                        className="modal-menu-item-container"
                        key={eachMenuItem._id}
                      >
                        <div className="modal-menu-img-desc-container">
                          <div className="modal-menu-img-container">
                            <img
                              src={`${apiUrl}/images/${eachMenuItem.image}`}
                              alt={eachMenuItem.name}
                              className="modal-menu-img"
                            />
                          </div>
                          <div className="modal-menu-desc-container">
                            <p className="modal-menu-item-name">
                              {eachMenuItem.name}
                            </p>
                            <p className="modal-menu-item-description">
                              {eachMenuItem.description}
                            </p>
                          </div>
                        </div>
                        <div className="modal-menu-price-container">
                          <p className="modal-menu-item-price">
                            ₹{eachMenuItem.price}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </Modal>
        </div>
      </div>
      <ExploreMenu
        menuCategory={menuCategory}
        setMenuCategory={setMenuCategory}
      />
      <hr className="home-horizontal-line" />
      <FoodDisplay menuCategory={menuCategory} />
      <div className="app-download-container" id="mobile-app">
        <p className="app-download-para">
          For Better Experience Download <br /> Tomato App
        </p>
        <div className="app-download-platforms-container">
          <img src={assets.play_store} alt="" className="app-download-img" />
          <img src={assets.app_store} alt="" className="app-download-img" />
        </div>
      </div>
    </>
  );
};

export default Home;
