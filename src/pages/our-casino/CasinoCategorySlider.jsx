import { useRef, useState } from "react";
import "./casino-category-slider.css";

const casinoCategories = [
    {
        id: "all",
        name: "All Casino",
        image: "/casino-slider/menu.png",
    },
    {
        id: "roulette",
        name: "Roulette",
        image: "/casino-slider/plus.png",
    },
    {
        id: "teenpatti",
        name: "Teenpatti",
        image: "/casino-slider/teenpatti.png",
    },
    {
        id: "poker",
        name: "Poker",
        image: "/casino-slider/coin.png",
    },
    {
        id: "baccarat",
        name: "Baccarat",
        image: "/casino-slider/icon.png",
    },
    {
        id: "dragon-tiger",
        name: "Dragon Tiger",
        image: "/casino-slider/tiger.png",
    },
    {
        id: "32-cards",
        name: "32 Cards",
        image: "/casino-slider/cards.png",
    },
    {
        id: "andar-bahar",
        name: "Andar Bahar",
        image: "https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/26.png",
    },
    {
        id: "lucky-7",
        name: "Lucky 7",
        image: "https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/27.png",
    },
    {
        id: "3-card-judgement",
        name: "3 Card Judgement",
        image: "/casino-slider/card.png",
    },
    {
        id: "casino-war",
        name: "Casino War",
        image: "/casino-slider/battle.png",
    },
    {
        id: "worli",
        name: "Worli",
        image: "/casino-slider/bonus.png",
    },
    {
        id: "sports",
        name: "Sports",
        image: "/casino-slider/ball.png",
    },
    {
        id: "bollywood",
        name: "Bollywood",
        image: "/casino-slider/movie.png",
    },
    {
        id: "lottery",
        name: "Lottery",
        image: "https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/33.png",
    },
    {
        id: "queen",
        name: "Queen",
        image: "/casino-slider/queen.png",
    },
    {
        id: "race",
        name: "Race",
        image: "/casino-slider/final.png",
    },
    {
        id: "others",
        name: "Others",
        image: "/casino-slider/level.png",
    },
];

const CasinoCategorySlider = ({
    selectedCategory,
    onCategoryChange,
    searchValue,
    onSearchChange,
}) => {
    const sliderRef = useRef(null);
    const [showSearch, setShowSearch] = useState(false);

    const scrollLeft = () => {
        sliderRef.current?.scrollBy({
            left: -350,
            behavior: "smooth",
        });
    };

    const scrollRight = () => {
        sliderRef.current?.scrollBy({
            left: 350,
            behavior: "smooth",
        });
    };

    const handleSearchToggle = () => {
        setShowSearch((prev) => !prev);
    };
    return (
        <div
            className={`casino-category-slider-wrapper ${showSearch ? "search-open" : ""
                }`}
        >
            <div className="casino-mobile-title-row">
                <span>OUR CASINO</span>

                {/* MOBILE SEARCH */}
                <div
                    className={`casino-mobile-search-container ${showSearch ? "mobile-search-active" : ""
                        }`}
                >
                    {showSearch && (
                        <input
                            type="text"
                            autoFocus
                            placeholder="Search for Casino"
                            value={searchValue}
                            onChange={(e) =>
                                onSearchChange(e.target.value)
                            }
                        />
                    )}

                    <button
                        type="button"
                        className="casino-mobile-search-button"
                        onClick={handleSearchToggle}
                    >
                        <i className="fas fa-search"/>
                    </button>
                </div>
            </div>

            <button
                type="button"
                className="casino-category-arrow casino-category-arrow-left"
                onClick={scrollLeft}
            >
                ‹
            </button>

            {/* CATEGORY LIST */}
            <div
                className="casino-category-slider"
                ref={sliderRef}
            >
                {casinoCategories.map((category) => (
                    <div
                        key={category.id}
                        className={`casino-category-item ${selectedCategory === category.id ? "active" : ""
                            }`}
                        onClick={() => onCategoryChange(category.id)}
                    >
                        <div className="casino-category-icon">
                            <img
                                src={category.image}
                                alt={category.name}
                            />
                        </div>

                        <span>{category.name}</span>
                    </div>
                ))}
            </div>

            {/* RIGHT BUTTON */}
            <button
                type="button"
                className="casino-category-arrow casino-category-arrow-right"
                onClick={scrollRight}
            >
                ›
            </button>

            <div
                className={`casino-search-container ${showSearch ? "search-active" : ""
                    }`}
            >
                {showSearch && (
                    <input
                        type="text"
                        autoFocus
                        placeholder="Search for Casino"
                        value={searchValue}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                )}

                <button
                    type="button"
                    className="casino-search-button"
                    onClick={handleSearchToggle}
                >
                    {showSearch ? "⌕" : "⌕"}
                </button>
            </div>
        </div>
    );
};

export default CasinoCategorySlider;