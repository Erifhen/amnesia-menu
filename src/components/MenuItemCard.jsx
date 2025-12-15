import PromoBadge from "./PromoBadge";
import PromoTimer from "./PromoTimer";

const neonColors = ["#00FF9C", "#00C2FF", "#FF4FD8"];

export default function MenuItemCard({ item, index, categoryId }) {
    const isDrink = categoryId === "drinks";
    const neonColor = neonColors[index % neonColors.length];

    return (
        <div className={`menu-card ${item.promo ? "promo" : ""}`}>

            <div
                className="image-wrapper shimmer"
                style={{ "--bg-img": `url(${item.image})` }}
            >
                <img src={item.image} alt={item.name} loading="lazy" />
                {item.promo && <PromoBadge text={item.promoText} />}
            </div>

            <div className="menu-info">
                <h3
                    className="item-name"
                    style={
                        isDrink
                            ? {
                                color: neonColor,
                                textShadow: `0 0 8px ${neonColor}`
                            }
                            : undefined
                    }
                >
                    {item.name}
                </h3>

                {item.ingredients && (
                    <p className="ingredients">
                        {item.ingredients.join(", ")}
                    </p>
                )}

                {item.size && <p className="size">{item.size}</p>}

                {item.sizes &&
                    item.sizes.map(s => (
                        <p key={s.label} className="size">
                            {s.label} — R$ {s.price}
                        </p>
                    ))}

                {!item.sizes && <p className="price">R$ {item.price}</p>}

                {item.promo && <PromoTimer />}

            </div>
        </div>
    );
}
