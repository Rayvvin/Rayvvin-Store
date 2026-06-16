import clsx from "clsx"
import Link from "next/link"
import { ProductPreviewType } from "types/global"
import Thumbnail from "../thumbnail"
import StarRatingComponent from "react-star-rating-component"
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

const ProductPreview = ({
  title,
  handle,
  thumbnail,
  price,
  store,
  category,
}: ProductPreviewType) => {
  return (
    <Link href={`/products/${handle}`} className="group block h-full">
      <div className="bg-white border border-neutral-100 rounded-2xl p-3 transition-all duration-300 hover:border-neutral-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.02)] flex flex-col h-full">
        <div className="overflow-hidden rounded-xl bg-neutral-50 relative aspect-[29/34] w-full">
          <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
            <Thumbnail thumbnail={thumbnail} size="full" />
          </div>
        </div>
        
        <div className="flex flex-col flex-grow mt-4 px-1">
          <div className="text-sm font-semibold text-neutral-800 line-clamp-2 min-h-[40px]">
            {title}
          </div>
          
          <div className="flex items-center justify-between mt-2">
            {category ? (
              <span className="text-xs text-neutral-400 font-medium">
                {category.name}
              </span>
            ) : (
              <span />
            )}
            
            <div className="text-xs flex items-center">
              <StarRatingComponent
                name="rate2"
                editing={false}
                starCount={5}
                value={0}
                renderStarIcon={() => (
                  <span className="text-xs leading-none">★</span>
                )}
                starColor={"#FFB447"}
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-auto pt-3 border-t border-neutral-100">
            <div className="flex items-baseline gap-x-2">
              {price ? (
                <>
                  {price.price_type === "sale" && (
                    <span className="line-through text-xs text-neutral-400 font-normal">
                      {price.original_price}
                    </span>
                  )}
                  <span
                    className={clsx("text-sm font-bold text-neutral-900", {
                      "text-rose-500": price.price_type === "sale",
                    })}
                  >
                    {price.calculated_price}
                  </span>
                </>
              ) : (
                <div className="w-16 h-5 animate-pulse bg-neutral-100 rounded"></div>
              )}
            </div>
            
            <div className="w-8 h-8 rounded-full border border-neutral-100 flex items-center justify-center transition-colors duration-300 group-hover:border-[#3D8B7A] group-hover:bg-[#3D8B7A]/5">
              <FontAwesomeIcon icon={faShoppingCart} className="text-[11px] text-neutral-400 group-hover:text-[#3D8B7A]" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default ProductPreview
