import { NgTemplateOutlet } from '@angular/common';
import { Component, input, signal, TemplateRef } from '@angular/core';
import { RotateElement } from "../../../../core/directives/rotate-element";

@Component({
  selector: 'app-obj-desc',
  imports: [RotateElement],
  templateUrl: './obj-desc.html',
  styleUrl: './obj-desc.css',
  standalone: true,
})
export class ObjDesc {
  title = input<string>();
  description = input<string>();
}
