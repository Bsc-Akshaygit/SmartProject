import { Component, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports:[NgIf],
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss']  
})
export class PortfolioComponent  {
  GeoWF=false
  gripper=false
  GWH=false
  RWF=false
  RAL=false
  PCG=false
  GeoWf(){
  this.GeoWF=true
  this.gripper=false
  this.GWH=false
  this.RWF=false
  this.RAL=false
  this.PCG=false
  }
  Gripper(){
    this.gripper=true
    this.GeoWF=false
    this.GWH=false
    this.RWF=false
    this.RAL=false
    this.PCG=false
  }
  GWHandling(){
    this.GWH=true
    this.RWF=false
    this.RAL=false
    this.PCG=false
    this.GeoWF=false
  this.gripper=false
  }
  RWFixture(){
    this.RWF=true
    this.RAL=false
    this.PCG=false
    this.GeoWF=false
    this.gripper=false
    this.GWH=false
  }
  RALine(){
    this.RAL=true
    this.PCG=false
    this.GeoWF=false
    this.gripper=false
    this.GWH=false
    this.RWF=false
  }
  PCGauges(){
  this.PCG=true
  this.GeoWF=false
  this.gripper=false
  this.GWH=false
  this.RWF=false
  this.RAL=false
  }
}

