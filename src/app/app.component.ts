import { Component } from "@angular/core";
import { RouterLink, RouterOutlet } from "@angular/router";
import { HeaderComponent } from "./header/header.component";
import {NavigationbarComponent} from "./navigationbar/navigationbar.component"
import { HomeComponent } from "./home/home.component";
import { AboutComponent } from "./about/about.component";
import { ServicesComponent } from "./services/services.component";
import { CareerComponent } from "./career/career.component";
import { ContactComponent } from "./contact/contact.component";
import { FooterComponent } from "./footer/footer.component";
import { PortfolioComponent } from "./portfolio/portfolio.component";

@Component({
  selector: "app-root",
  imports: [RouterOutlet,HeaderComponent, NavigationbarComponent, HomeComponent, ServicesComponent, AboutComponent, CareerComponent, ContactComponent,FooterComponent,PortfolioComponent],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
})
export class AppComponent {
}
