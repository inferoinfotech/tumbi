import type { Metadata } from "next";
import { MyOrders } from "@/components/orders/MyOrders";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "My Orders",
  description: "Track the status of your Tumbi WhatsApp enquiries and reorder your favourites.",
  alternates: { canonical: "/my-orders" },
  robots: { index: false, follow: true },
};

export default function MyOrdersPage() {
  return (
    <>
      <PageHero
        eyebrow="your tumbi bag history"
        title={<>My <span className="squiggle-underline">orders</span></>}
        tone="bg-lilac-100"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/my-orders", label: "My Orders" },
        ]}
      >
        Every enquiry you send on WhatsApp is saved here, with live status updates from our team.
      </PageHero>
      <section className="container-x max-w-4xl pt-4">
        <MyOrders />
      </section>
    </>
  );
}
