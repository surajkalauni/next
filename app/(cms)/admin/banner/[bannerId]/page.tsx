
import BannerUpdateForm from "@/components/banner/BannerUpdate";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Banner Update || Admin Dashboard",
};

export default function EditBannerPage(){
    return(
        <>
         <div className="bg-gray-50 p-3 shadow rounded-md ">
        <div className="flex w-full justify-between items-center">
          <h1 className="flex-1 text-4xl font-semibold text-slate-800 text-shadow-lg">
            Banner Update Form
          </h1>
        </div>
      </div>

      <div className="bg-gray-50 p-3 shadow rounded-md ">
        <div className="flex w-full justify-between items-center">
            <BannerUpdateForm/>
        </div>
      </div>
        
        </>
    )
}