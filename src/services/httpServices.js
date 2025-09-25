import http from "@/http-common";

class HttpServices{
    getData(path){
        return http.get(path);
    }
}

export default new HttpServices();