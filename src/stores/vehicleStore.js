import {create} from "zustand";
import axios from "axios";

export const useVehicleStore = create( (set, get) => ({
    vehicle: {},

    setVehicle: newVehicle => set( () => ({vehicle: newVehicle}) ),

    getVehicle: async (id) => {
        const res = await axios.get(`http://localhost:8000/api/vehicles/${id}`)
        get().setVehicle(res.data.data)
    }
}) )