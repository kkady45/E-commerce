import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { storeContext } from "../Store/Store";

export default function Home() {
  const [menClothes, setMenClothes] = useState([]);
  const [womenClothes, setWomenClothes] = useState([]);
  const [jewelery, setJewelery] = useState([]);
  const [electronics, setElectronics] = useState([]);

  const { receiveProduct } = useContext(storeContext) ?? {
    receiveProduct: () => {},
  };

  async function getData(cat, setData) {
    try {
      const url = `https://fakestoreapi.com/products/category/${encodeURIComponent(
        cat
      )}`;
      const { data } = await axios.get(url);
      setData(Array.isArray(data) ? data : []);
    } catch (e) {
      console.warn(`Failed to fetch ${cat}:`, e);
      setData([]);
    }
  }

  function showData(arr) {
    return (arr ?? []).map((obj) => {
      const hasRating = Number.isFinite(obj?.rating?.rate);
      const priceText =
        typeof obj?.price === "number"
          ? `${obj.price.toFixed(2)}$`
          : `${obj?.price ?? ""}$`;

      return (
        <div key={obj.id} className="col-lg-2">
          <div className="position-relative h-100">
            <Link to={`/productDetails/${obj.id}`}>
              <img
                className="w-100"
                src={obj?.image || "/placeholder-product.png"}
                alt={obj?.title || "Product"}
              />
            </Link>

            <p className="mt-2">{obj?.title || "Untitled product"}</p>
            <p>{priceText}</p>

            <button
              onClick={() => receiveProduct?.(obj)}
              className="btn btn-outline-info"
            >
              Buy now
            </button>

            {hasRating && (
              <div className="position-absolute top-0 end-0 bg-danger text-white fs-6 px-2 py-1">
                {obj.rating.rate}
              </div>
            )}
          </div>
        </div>
      );
    });
  }

  useEffect(() => {
    getData("men's clothing", setMenClothes);
    getData("women's clothing", setWomenClothes);
    getData("jewelery", setJewelery);
    getData("electronics", setElectronics);
  }, []);

  return (
    <>
      <div className="container margo">
        {/* Row 1: Men / Women */}
        <div className="row g-2">
          <div className="col-lg-4">
            <div>
              <h1>
                Trending <br /> Men&apos;s Clothing <br /> to buy
              </h1>
            </div>
          </div>

          {menClothes.length > 0 ? showData(menClothes) : null}

          <div className="col-lg-4">
            <div>
              <h1>
                Trending <br /> Women&apos;s Clothing <br /> to buy
              </h1>
            </div>
          </div>

          {womenClothes.length > 0 ? showData(womenClothes) : null}
        </div>

        {/* Row 2: Jewelery / Electronics */}
        <div className="row gy-3">
          <div className="col-lg-4 mt-5">
            <div>
              <h1>
                Trending <br /> Jewelery <br /> to buy
              </h1>
            </div>
          </div>
          {jewelery.length > 0 ? showData(jewelery) : null}

          <div className="col-lg-4 mt-5">
            <div>
              <h1>
                Trending <br /> Electronics <br /> to buy
              </h1>
            </div>
          </div>
          {electronics.length > 0 ? showData(electronics) : null}
        </div>
      </div>
    </>
  );
}
