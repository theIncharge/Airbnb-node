import express from 'express'
import { createHotelHandler, getAllHotelsHandler, getHotelByIdHandler } from '../../controllers/hotels.controllers'
import { validateRequestBody } from '../../validators'
import { hotelSchema } from '../../validators/hotel.validator'


const hotelRouter =express.Router()

hotelRouter.post('/',validateRequestBody(hotelSchema),createHotelHandler)
hotelRouter.get('/:id',getHotelByIdHandler)
hotelRouter.get('/',getAllHotelsHandler)

export default hotelRouter

