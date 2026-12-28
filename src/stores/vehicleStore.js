import {create} from "zustand";
import axios from "../api/axios.js";

export const useVehicleStore = create( (set, get) => ({
    vehicle: {},

    setVehicle: newVehicle => set( () => ({vehicle: newVehicle}) ),

    getVehicle: async (id) => {
        const res = await axios.get(`/api/vehicles/${id}`)
        get().setVehicle(res.data.data)
    }
}) )