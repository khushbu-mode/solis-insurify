'use client'
import { useRouter } from "next/navigation";

const SellCategoriesComp = () => {
  const categories = [
    {
      title: 'Motor Products',
      items: [
        { label: 'Motor', icon: '/categories/moto.png',route:"/agent/sell-categories/motor" },
        { label: 'Car', icon: '/categories/car.png',route:"/agent/sell-categories/car" },
        { label: 'Commercial', icon: '/categories/truck.png',route:"/agent/sell-categories/commercial" },
      ],
    },
    {
      title: 'Life Products',
      items: [{ label: 'Life', icon: '/categories/life.png',route:"/agent/sell-categories/life" }],
    },
    {
      title: 'Health Products',
      items: [
        { label: 'Health', icon: '/categories/health.png',route:"/agent/sell-categories/health" },
        { label: 'Personal Accidental', icon: '/categories/personal.png',route:"/agent/sell-categories/personal-accidental" },
        { label: 'Group', icon: '/categories/group.png',route:"/agent/sell-categories/group" },
        { label: 'Travel', icon: '/categories/group.png',route:"/agent/sell-categories/travel" },

      ],
    },
    {
      title: 'Non Motor Products',
      items: [{ label: 'Non Motor', icon: '/categories/nonmotor.png',route:"/agent/sell-categories/non-motor" }],
    },
  ];

  return (
    <div className="p-6 min-h-screen mt-12">
      {categories.map((category, index) => (
        <div key={index} className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{category.title}</h3>
          <div className="flex flex-wrap gap-10">
            {category.items.map((item, i) => (
              <ProductCategoryCard key={i} item={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const ProductCategoryCard = ({ item }) => {
  const router = useRouter()
  return (
    <div onClick={()=>{router.push(item?.route)}} className="flex flex-col items-center text-center gap-2 cursor-pointer">
      <div className="w-auto h-auto">
        <img src={item?.icon} alt={item?.label} className="w-25 h-auto object-contain" />
      </div>
      <span className="text-sm font-[500] text-gray-700">{item?.label}</span>
    </div>
  );
};




export default SellCategoriesComp;
