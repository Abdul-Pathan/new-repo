import { Injectable } from "@angular/core";
import { CAPTCH_SECREAT_KEY, CAPTCH_SITE_KEY } from "src/app/resources/app.constant";

@Injectable({ 
    providedIn: 'root' 
})
export class RecaptchaConfigService {
    public readonly config = {
        siteKey: CAPTCH_SITE_KEY,
        secretKey: CAPTCH_SECREAT_KEY,
        theme: 'light', //'light' | 'dark' 
        size: 'normal', //'compact' | 'normal'
        lang: 'es',
        type: 'image' //'image' | 'audio' 
    };
}