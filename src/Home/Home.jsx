import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { storeContext } from "../Store/Store";

export default function Home() {
  const ctx = useContext(storeContext) || {};
  const receiveProduct = ctx.receiveProduct || (() => {}); // safe fallback

  const [data, setData] = useState({
    men: [],
    women: [],
    jewelery: [],
    electronics: [],
  });
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;

    async function fetchAll() {
      try {
        setLoading(true);
        const cats = [
          "men's clothing",
          "women's clothing",
          "jewelery",
          "electronics",
        ];

        const urls = cats.map(
          (c) =>
            `https://fakestoreapi.com/products/category/${encodeURIComponent(
              c
            )}`
        );

        const res = await Promise.all(urls.map((u) => axios.get(u)));
        if (!alive) return;

        setData({
          men: Array.isArray(res[0]?.data) ? res[0].data : [],
          women: Array.isArray(res[1]?.data) ? res[1].data : [],
          jewelery: Array.isArray(res[2]?.data) ? res[2].data : [],
          electronics: Array.isArray(res[3]?.data) ? res[3].data : [],
        });
        setErr("");
      } catch (e) {
        setErr("Failed to load products. Please try again.");
      } finally {
        if (alive) setLoading(false);
      }
    }

    fetchAll();
    return () => {
      alive = false;
    };
  }, []);

  function Grid({ items }) {
    return (items ?? []).map((p) => {
      const hasRating = Number.isFinite(p?.rating?.rate);
      const price =
        typeof p?.price === "number"
          ? `${p.price.toFixed(2)}$`
          : `${p?.price ?? ""}$`;
      return (
        <div key={p.id} className="col-lg-2 col-md-3 col-sm-4 col-6 mb-3">
          <div className="position-relative h-100">
            <Link to={`/productDetails/${p.id}`}>
              <img
                className="w-100"
                src={p?.image || "/placeholder-product.png"}
                alt={p?.title || "Product"}
              />
            </Link>
            <p className="mt-2">{p?.title || "Untitled product"}</p>
            <p>{price}</p>
            <button
              onClick={() => receiveProduct(p)}
              className="btn btn-outline-info"
            >
              Buy now
            </button>
            {hasRating && (
              <div className="position-absolute top-0 end-0 bg-danger text-white fs-6 px-2 py-1">
                {p.rating.rate}
              </div>
            )}
          </div>
        </div>
      );
    });
  }

  if (loading) {
    return (
      <div className="container margo">
        <p className="py-5 text-center">Loading products…</p>
      </div>
    );
  }

  if (err) {
    return (
      <div className="container margo">
        <p className="py-5 text-center text-danger">{err}</p>
      </div>
    );
  }

  return (
    <div className="container margo">
      <div className="row g-2 align-items-start">
        <div className="col-lg-4">
          <h1>
            Trending
            <br />
            Men&apos;s Clothing
            <br />
            to buy
          </h1>
        </div>
        <Grid items={data.men} />
        <div className="col-lg-4">
          <h1>
            Trending
            <br />
            Women&apos;s Clothing
            <br />
            to buy
          </h1>
        </div>
        <Grid items={data.women} />
      </div>

      <div className="row gy-3 mt-5 align-items-start">
        <div className="col-lg-4">
          <h1>
            Trending
            <br />
            Jewelery
            <br />
            to buy
          </h1>
        </div>
        <Grid items={data.jewelery} />
        <div className="col-lg-4 mt-4 mt-lg-0">
          <h1>
            Trending
            <br />
            Electronics
            <br />
            to buy
          </h1>
        </div>
        <Grid items={data.electronics} />
      </div>
    </div>
  );
}
