import {create} from "zustand";
import axios from "axios";

export const useRouteStore = create( (set, get) => ({
    route: {},

    setRoute: newRoute => set( () => ({route: newRoute}) ),

    getRoute: async (id) => {
        const res = await axios.get(`http://localhost:8000/api/routes/${id}`)
        get().setRoute(res.data.data)
    }
}) )