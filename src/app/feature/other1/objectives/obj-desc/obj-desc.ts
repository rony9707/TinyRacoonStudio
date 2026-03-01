import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RotateElement } from "../../../../core/directives/rotate-element";

@Component({
  selector: 'app-obj-desc',
  imports: [RotateElement],
  templateUrl: './obj-desc.html',
  styleUrl: './obj-desc.css',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ObjDesc {
  title = input<string>();
  description = input<string>();
}
