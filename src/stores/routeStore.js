import {create} from "zustand";
import axios from "../api/axios.js";

export const useRouteStore = create( (set, get) => ({
    route: {},

    setRoute: newRoute => set( () => ({route: newRoute}) ),

    getRoute: async (id) => {
        const res = await axios.get(`/api/routes/${id}`)
        get().setRoute(res.data.data)
    }
}) )