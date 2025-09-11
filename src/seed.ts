import { getPayload } from "payload";
import config from "@payload-config";
import { stripe } from "./lib/stripe";

const categories = [
  {
    name: "All",
    slug: "all",
  },
  {
    name: "Electronics",
    color: "#7EC8E3",
    slug: "electronics",
    subcategories: [
      { name: "Smartphones", slug: "smartphones" },
      { name: "Laptops", slug: "laptops" },
      { name: "Tablets", slug: "tablets" },
      { name: "Cameras", slug: "cameras" },
      { name: "Wearables", slug: "wearables" },
      { name: "Audio & Headphones", slug: "audio-headphones" },
      { name: "Computer Components", slug: "computer-components" },
    ],
  },
  {
    name: "Fashion",
    color: "#FF9AA2",
    slug: "fashion",
    subcategories: [
      { name: "Men's Clothing", slug: "mens-clothing" },
      { name: "Women's Clothing", slug: "womens-clothing" },
      { name: "Shoes", slug: "shoes" },
      { name: "Watches", slug: "watches" },
      { name: "Bags & Accessories", slug: "bags-accessories" },
      { name: "Jewelry", slug: "jewelry" },
    ],
  },
  {
    name: "Home & Kitchen",
    color: "#FFD700",
    slug: "home-kitchen",
    subcategories: [
      { name: "Furniture", slug: "furniture" },
      { name: "Home Decor", slug: "home-decor" },
      { name: "Kitchen Appliances", slug: "kitchen-appliances" },
      { name: "Bedding", slug: "bedding" },
      { name: "Storage & Organization", slug: "storage-organization" },
    ],
  },
  {
    name: "Beauty & Personal Care",
    color: "#D8B5FF",
    slug: "beauty-personal-care",
    subcategories: [
      { name: "Makeup", slug: "makeup" },
      { name: "Skincare", slug: "skincare" },
      { name: "Hair Care", slug: "hair-care" },
      { name: "Fragrances", slug: "fragrances" },
      { name: "Personal Hygiene", slug: "personal-hygiene" },
    ],
  },
  {
    name: "Sports & Outdoors",
    color: "#96E6B3",
    slug: "sports-outdoors",
    subcategories: [
      { name: "Fitness Equipment", slug: "fitness-equipment" },
      { name: "Camping & Hiking", slug: "camping-hiking" },
      { name: "Cycling", slug: "cycling" },
      { name: "Team Sports", slug: "team-sports" },
      { name: "Water Sports", slug: "water-sports" },
    ],
  },
  {
    name: "Toys & Games",
    color: "#FFB347",
    slug: "toys-games",
    subcategories: [
      { name: "Action Figures", slug: "action-figures" },
      { name: "Puzzles", slug: "puzzles" },
      { name: "Board Games", slug: "board-games" },
      { name: "Outdoor Play", slug: "outdoor-play" },
      { name: "Educational Toys", slug: "educational-toys" },
    ],
  },
  {
    name: "Automotive",
    color: "#FF6B6B",
    slug: "automotive",
    subcategories: [
      { name: "Car Electronics", slug: "car-electronics" },
      { name: "Car Parts", slug: "car-parts" },
      { name: "Motorcycle Accessories", slug: "motorcycle-accessories" },
      { name: "Tools & Equipment", slug: "tools-equipment" },
    ],
  },
  {
    name: "Health",
    color: "#B5B9FF",
    slug: "health",
    subcategories: [
      { name: "Medical Supplies", slug: "medical-supplies" },
      { name: "Vitamins & Supplements", slug: "vitamins-supplements" },
      { name: "Wellness", slug: "wellness" },
      { name: "First Aid", slug: "first-aid" },
    ],
  },
  {
    name: "Groceries",
    color: "#FFCAB0",
    slug: "groceries",
    subcategories: [
      { name: "Fruits & Vegetables", slug: "fruits-vegetables" },
      { name: "Snacks", slug: "snacks" },
      { name: "Beverages", slug: "beverages" },
      { name: "Meat & Seafood", slug: "meat-seafood" },
      { name: "Pantry Staples", slug: "pantry-staples" },
    ],
  },
  {
    name: "Books & Stationery",
    color: "#FFE066",
    slug: "books-stationery",
    subcategories: [
      { name: "Fiction", slug: "fiction" },
      { name: "Non-Fiction", slug: "non-fiction" },
      { name: "Educational", slug: "educational" },
      { name: "Children's Books", slug: "childrens-books" },
      { name: "Office Supplies", slug: "office-supplies" },
    ],
  },
  {
    name: "Other",
    slug: "other",
  },
];

const seed = async () => {
  const payload = await getPayload({ config });

  // --- TENANT ---
  const adminAccount = await stripe.accounts.create({});
  const existingTenant = await payload.find({
    collection: "tenants",
    where: { slug: { equals: "admin" } },
  });

  let adminTenant;
  if (existingTenant.docs.length > 0) {
    console.log("⚠️ Admin tenant already exists, skipping creation.");
    adminTenant = existingTenant.docs[0];
  } else {
    adminTenant = await payload.create({
      collection: "tenants",
      data: {
        name: "admin",
        slug: "admin",
        stripeAccountId: adminAccount.id,
        stripeDetailsSubmitted: true,
      },
    });
    console.log("✅ Admin tenant created");
  }

  // --- USER ---
  const existingUser = await payload.find({
    collection: "users",
    where: { email: { equals: "admin@auriya.demo.com" } },
  });

  if (existingUser.docs.length > 0) {
    console.log("⚠️ Admin user already exists, skipping creation.");
  } else {
    await payload.create({
      collection: "users",
      data: {
        email: "admin@auriya.demo.com",
        password: "demo",
        roles: ["super-admin"],
        username: "admin",
        tenants: adminTenant
          ? [
              {
                tenant: adminTenant.id,
              },
            ]
          : [],
      },
    });
    console.log("✅ Admin user created");
  }

  // --- CATEGORIES ---
  for (const category of categories) {
    const existingCategory = await payload.find({
      collection: "categories",
      where: { slug: { equals: category.slug } },
    });

    let parentCategory;
    if (existingCategory.docs.length > 0) {
      console.log(`⚠️ Category '${category.slug}' already exists, skipping...`);
      parentCategory = existingCategory.docs[0];
    } else {
      parentCategory = await payload.create({
        collection: "categories",
        data: {
          name: category.name,
          slug: category.slug,
          color: category.color,
          parent: null,
        },
      });
      console.log(`✅ Category created: ${category.slug}`);
    }

    for (const subcategory of category.subcategories || []) {
      const existingSub = await payload.find({
        collection: "categories",
        where: { slug: { equals: subcategory.slug } },
      });

      if (existingSub.docs.length > 0) {
        console.log(`⚠️ Subcategory '${subcategory.slug}' already exists, skipping...`);
      } else if (parentCategory && parentCategory.id) {
        await payload.create({
          collection: "categories",
          data: {
            name: subcategory.name,
            slug: subcategory.slug,
            parent: parentCategory.id,
          },
        });
        console.log(`✅ Subcategory created: ${subcategory.slug}`);
      } else {
        console.warn(`⚠️ Could not create subcategory '${subcategory.slug}' because parent category is undefined.`);
      }
    }
  }
};

try {
  await seed();
  console.log("🌱 Seeding finished successfully!");
  process.exit(0);
} catch (error) {
  console.error("❌ Seeding failed:", error);
  process.exit(1);
}
