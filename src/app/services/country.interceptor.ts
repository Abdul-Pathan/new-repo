
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/internal/operators/map';

@Injectable({
    providedIn: 'root'
})
export class CountryInterceptor implements HttpInterceptor {
    countryList = [];

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

        if (req.url.endsWith('/api/country')) {

            if (this.countryList.length > 0) {
                return  of(new HttpResponse({ body: ({ data: this.countryList} as any).default, status: 200}) );
            } else {
                return next.handle(req).pipe(
                    map( (response: any) => {this.countryList = response.data; return response; } )
                );
            }
        }
    }


}
