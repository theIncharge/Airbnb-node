import { NextFunction, Request, Response } from "express";
import { createHotelDto } from "../dto/hotel.dto";
import { createHotelService, getHotelByIdService } from "../services/hotel.service";

export async function createHotelHandler(req:Request,res:Response,next:NextFunction){
    try {
        const hotelData:createHotelDto=req.body
        const hotelResponse= await createHotelService(hotelData)
        res.status(201).json({
            message:"Hotel Created Succesfully",
            data:hotelResponse,
            success:true
        })
    } catch (error) {
        next(error)
    }
}

export async function getHotelByIdHandler(req:Request,res:Response,next:NextFunction){
    const hotelResponse=await getHotelByIdService(Number(req.params.id))

    res.status(200).json({
        message:"Hotel Found Successfully",
        data: hotelResponse,
        success:true
    })
}