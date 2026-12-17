import FooterWithMinimalOutline from "@/components/ui/footer-with-minimal-outline";
import { BRAND } from "@/lib/data";

export default function SiteFooter() {
  return (
    <FooterWithMinimalOutline
      brandName="Cake Fairy"
            copyright={`© ${new Date().getFullYear()} Cake Fairy`}
      columns={[
        { heading: "Explore", links: [{ text: "Our cakes", url: "#cakes" }, { text: "Order online", url: "#order" }, { text: "Gallery", url: "#gallery" }, { text: "Café menu", url: "#menu" }] },
        { heading: "Learn", links: [{ text: "Baking classes", url: "#classes" }, { text: "Reviews", url: "#reviews" }, { text: "FAQ", url: "#faq" }] },
        { heading: "Visit", links: [{ text: "Bulawayo", url: "#contact" }, { text: "Joina City", url: "#contact" }, { text: "Avondale", url: "#contact" }] },
        { heading: "Follow", links: [{ text: "Instagram", url: BRAND.instagram }, { text: "Facebook", url: BRAND.facebook }, { text: "Email us", url: `mailto:${BRAND.email}` }] },
      ]}
    />
  );
}
