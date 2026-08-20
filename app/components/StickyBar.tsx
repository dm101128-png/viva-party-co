import { business } from "../site-config";
import { TrackedLink } from "./TrackedLink";

export function StickyBar() { return <nav className="sticky-bar" aria-label="Quick contact"><TrackedLink href={`tel:${business.phoneHref}`} event="phone_call_click"><span>☎</span>Call</TrackedLink><TrackedLink href={`sms:${business.phoneHref}`} event="text_message_click"><span>◌</span>Text</TrackedLink><TrackedLink href="#availability" event="availability_form_start"><span>✓</span>Check Date</TrackedLink></nav>; }
