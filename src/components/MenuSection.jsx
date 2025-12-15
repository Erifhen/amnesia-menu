import MenuItemCard from "./MenuItemCard";

export default function MenuSection({ category }) {
  return (
    <section className="menu-section">
     {category.items.map((item, index) => (
  <MenuItemCard
    key={item.id}
    item={item}
    index={index}
    categoryId={category.id}
  />
))}

    </section>
  );
}
