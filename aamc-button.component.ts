import {
  SmartAction,
  SmartActionButtonType,
  SmartActionButtonIconPlacement,
} from '@aamc/models';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  ElementRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { AamcToolTipModule } from '../tool-tip';

/**
 * Reusable button component for AAMC UI.
 * This component is used to create buttons with different styles and actions. Under the hood it uses the Material Angular Button component.
 */
@Component({
  standalone: true,
  imports: [CommonModule, MatTooltipModule, MatButtonModule, AamcToolTipModule],
  selector: 'aamc-button',
  templateUrl: './aamc-button.component.html',
  styleUrls: ['./aamc-button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AamcButtonComponent implements OnChanges {
  /** smartAction object replaces the need for individual button inputs and outputs in one easy to set interface. Mostly used when buttons are configured via JSON objects from TS files.  */
  @Input() smartAction?: SmartAction;
  /** The text label displayed within the button and aria-label if the ariaLabel input isn't specified  */
  @Input() name?: string;
  /** Button type is an enum with values Primary, Secondary, Emphasis and Warning. It is used to control mat-button configuration and styles.  */
  @Input() buttonType?: SmartActionButtonType;
  /** Mini button is 20px in height. Used where space is limited such as in table cells and notifications. */
  @Input() mini?: boolean;
  /** When true, the button will be set to disabled state. Otherwise, the button will be active. */
  @Input() disabled?: boolean;
  /** Custom accessibility button description used by screen readers. If not provided, the 'name' input is used. */
  @Input() ariaLabel?: string;
  /** The tooltip content to be displayed when hovering over the button. Button name is used if a tooltip is not provided. */
  @Input() toolTipMessage?: string;
  /** The name of icon to display next to button name/text. Do not include the aamc-i prefix, for example to use aamc-i-circle-check provide 'circle-check'.  */
  @Input() aamcIconClass?: string;
  /** Placement of icon within button. Left or right of button text. */
  @Input() iconPlacement?: SmartActionButtonIconPlacement;
  /** When true, the UPPERCASE transformation for the button name/text will be disabled and the name will be rendered in the casing provided to name. */
  @Input() notUpperCase?: boolean;
  /** The type of the button element. Accepts standard button types: 'button', 'submit', or 'reset'. Defaults to 'button'. */
  @Input() type?: 'button' | 'submit' | 'reset' = 'button';
  /** Callback function triggered by button click event. */
  @Output() actionTrigger: EventEmitter<void> = new EventEmitter();

  readonly smartActionButtonType = SmartActionButtonType;
  readonly smartActionButtonIconPlacement = SmartActionButtonIconPlacement;

  constructor(private el: ElementRef) {}

  /**
   * On changes lifecycle hook, handle input changes and set default values.
   */
  ngOnChanges(): void {
    this.mini = this.mini ?? this.smartAction?.mini ?? false;
    this.disabled = this.disabled ?? this.smartAction?.disabled ?? false;
    this.name = this.name ?? this.smartAction?.name;
    this.ariaLabel = this.ariaLabel ?? this.smartAction?.ariaLabel;
    this.toolTipMessage =
      this.toolTipMessage ?? this.smartAction?.toolTipMessage;
    this.buttonType = this.buttonType ?? this.smartAction?.buttonType;
    this.aamcIconClass = this.aamcIconClass ?? this.smartAction?.aamcIconClass;
    this.iconPlacement =
      this.iconPlacement ??
      this.smartAction?.iconPlacement ??
      SmartActionButtonIconPlacement.Left;
    this.notUpperCase =
      this.notUpperCase ?? this.smartAction?.notUpperCase ?? false;
  }

  /**
   * Emit actionTrigger event when button is clicked.
   */
  onActionTriggered(): void {
    this.actionTrigger.emit();
  }

  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if ((event.key === 'Enter' || event.key === ' ') && !this.disabled) {
      event.preventDefault();
      this.onActionTriggered();
      // Also trigger native click for full compatibility
      const button = this.el.nativeElement.querySelector('button');
      if (button) {
        button.click();
      }
    }
  }
}
import figma, { html } from '@figma/code-connect/html';

figma.connect('https://…node-id=…', {
  props: {
    label: figma.string('Label'),
    disabled: figma.boolean('Disabled'),
    size: figma.enum('Size', { small: 'sm', large: 'lg' }),
  },
  example: (props) => html`
    <my-button [disabled]="${props.disabled}" size="${props.size}"
      >${props.label}</my-button
    >
  `,
});
