import { Component, Inject, PLATFORM_ID, AfterViewInit } from '@angular/core';
import { isPlatformBrowser, NgIf } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [NgIf],
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss']
})
export class PortfolioComponent implements AfterViewInit {
  GeoWF = true;
  gripper = true;
  GWH = true;
  RWF = true;
  RAL = true;
  PCG = true;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Highlight "All" button on initial load (safe on browser only)
      const allButton = document.getElementById("all");
      if (allButton) {
        allButton.style.backgroundColor = "#dbd33c";
      }
    }
  }

  GeoWf() {
    this.setVisible("GeoWF");
    this.highlightBtn("gwf");
  }

  Gripper() {
    this.setVisible("gripper");
    this.highlightBtn("gri");
  }

  GWHandling() {
    this.setVisible("GWH");
    this.highlightBtn("gwfi");
  }

  RWFixture() {
    this.setVisible("RWF");
    this.highlightBtn("rwf");
  }

  RALine() {
    this.setVisible("RAL");
    this.highlightBtn("ral");
  }

  PCGauges() {
    this.setVisible("PCG");
    this.highlightBtn("pcg");
  }

  All() {
    this.GeoWF = true;
    this.gripper = true;
    this.GWH = true;
    this.RWF = true;
    this.RAL = true;
    this.PCG = true;
    this.resetButtonStyles();
    this.highlightBtn("all");
  }

  private setVisible(visibleId: string) {
    this.GeoWF = visibleId === "GeoWF";
    this.gripper = visibleId === "gripper";
    this.GWH = visibleId === "GWH";
    this.RWF = visibleId === "RWF";
    this.RAL = visibleId === "RAL";
    this.PCG = visibleId === "PCG";
    this.resetButtonStyles();
  }

  private highlightBtn(id: string) {
    if (isPlatformBrowser(this.platformId)) {
      const element = document.getElementById(id);
      if (element) {
        element.style.backgroundColor = "#dbd33c";
      }
    }
  }

  private resetButtonStyles() {
    if (isPlatformBrowser(this.platformId)) {
      const ids = ["all", "gwf", "gri", "gwfi", "rwf", "ral", "pcg"];
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.backgroundColor = "white";
      });
    }
  }
}
