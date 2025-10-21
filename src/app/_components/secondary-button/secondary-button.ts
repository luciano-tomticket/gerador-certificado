import { Component, input } from '@angular/core';
import { NgStyle } from "@angular/common";

@Component({
  selector: 'app-secondary-button',
  imports: [NgStyle],
  templateUrl: './secondary-button.html',
  styleUrl: './secondary-button.css'
})
export class SecondaryButton {
  textoBotao = input.required<string>();
  phClass = input<string>();
  disabled = input<boolean>(false);
}
