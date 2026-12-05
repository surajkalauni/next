"use client";

import { BannerFormData, SingleBannerData } from "@/lib/types/BannerTypes";
import BannerForm from "./BannerForm";
import { toast } from "sonner";
import { useParams, useRouter } from "next/navigation";
import { axiosClient } from "@/config/AxiosConfig";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";


export default function BannerUpdateForm() {
  const router = useRouter();

  const [detail,setDetail]=useState<SingleBannerData>();
  const [loading,setLoading]=useState<boolean>(true)

  const params = useParams()

  const submitBannerUpdate = async (data: BannerFormData) => {
    try {
      await axiosClient.put("/banner/"+params.catId, data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: "Bearer " + Cookies.get("token"),
        },
      });
      toast.success("Banner updated successfully");
      router.push("/admin/banner");
    } catch (exception) {
      console.error({exception})
      toast.error("Error Updating Banner..", {
        description: "Error while updating banner,please try again later...",
      });
    }
  };
  const getBannerDetail=async ()=>{
    try{
      //console.log("/banner"+params.catId)
      const result = await axiosClient.get("/banner/"+params.catId,{
      headers:{
        Authorization:"Bearer "+Cookies.get("token")
      }
    
     }) as {result:SingleBannerData} 
     setDetail(result.result)
    }catch{
      toast.error("Banner not found")
      router.push("/admin/banner")

    }finally{
      setLoading(false)
    }
  }
  useEffect(()=>{
    return()=>{
      getBannerDetail()
    }
  },[params])
  return(
    loading ? "Loading...":
    <BannerForm formAction={submitBannerUpdate} detail={detail} />
  )
}
