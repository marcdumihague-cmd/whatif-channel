// "The Casino Doesn't Know My Reflection Is 10 Seconds Ahead": who is who. Recolours the kit's people for this film only (own bundle).
import React from "react";
import "../mk/cast"; // it recolours people too: load it first, ours win
import { DAY, Light } from "../hq/core";
import { CAST } from "../hq/head";
import { Actor, ActorProps, BUILD, FIT } from "../hq/body";
Object.assign(FIT.ELI, { top: "#2FA866", sleeve: "#2FA866" }); // you, 24
Object.assign(CAST.LIA, { skin: "#F6CBA8", hair: "#C9702E", brow: "#8A4A1E", iris: "#3E8A5A", lash: 0.5, lips: 0.2 }); // Poppy, 8: your hair, short legs, normal head = a child
Object.assign(BUILD.LIA, { sw: 74, cw: 68, ww: 66, hw: 70, sp: 226, leg: [140, 128], arm: [112, 104], k: 0.62, nw: 20 });
Object.assign(FIT.LIA, { kind: "jacket", top: "#FFC928", sleeve: "#FFC928", rib: "#E0A510", under: "#FFFFFF", pants: "#4A79C4", shoe: "#FF5A6A", sole: "#FFFFFF" });
Object.assign(CAST.MIA, { lips: 1 }); // Ava, the dealer: white shirt, black waistcoat
Object.assign(FIT.MIA, { kind: "cardigan", top: "#22222E", sleeve: "#F4F2F8", rib: "#17171F", under: "#F4F2F8", pants: "#22222E", shoe: "#17171F", sole: "#0E0E14", letter: undefined });
Object.assign(CAST.COLE, { skin: "#E3B48E", hair: "#E6E2DC", brow: "#4A4450", iris: "#B8862E", age: 1 }); // Silas, the casino owner: silver hair, purple suit, gold shirt
Object.assign(FIT.COLE, { kind: "cardigan", top: "#6A2C9C", sleeve: "#6A2C9C", rib: "#4E1E76", under: "#FFC928", pants: "#4E1E76", shoe: "#17171F", sole: "#0E0E14", letter: undefined });
Object.assign(CAST.ME, { hair: "#A85A28", brow: "#7A3E18", iris: "#3E8A5A", age: 1 }); // Dad: your hair
Object.assign(FIT.ME, { top: "#B23A34", sleeve: "#B23A34", rib: "#8C2A26", under: "#B23A34" });
Object.assign(FIT.DEAN, { glove: undefined, short: false, kind: "jacket", top: "#2A2A34", sleeve: "#2A2A34", rib: "#17171F", under: "#C8503F", pants: "#3A4A6E", shoe: "#17171F", sole: "#0E0E14", letter: undefined }); // the man in the bar
Object.assign(CAST.TANNER, { skin: "#E8B088", hair: "#5A3A26", brow: "#3A2418" });
Object.assign(FIT.TANNER, { kind: "scrubs", top: "#F4F2F8", sleeve: "#F4F2F8", rib: "#D9D6E2", under: "#F4F2F8", pants: "#3A3A48", apron: "#E2574C", shoe: "#17171F", sole: "#0E0E14", short: true }); // Tyler, the cook
export const LightCtx = React.createContext<Light>(DAY);
export type A = Partial<ActorProps> & { t: number; x: number };
const mk = (who: ActorProps["who"], s = 1): React.FC<A> => (p) => <Actor who={who} light={React.useContext(LightCtx)} s={s} pose="stand" emo="neutral" {...p} />;
export const You = mk("ELI"), Poppy = mk("LIA"), Ava = mk("MIA"), Silas = mk("COLE"), Dad = mk("ME"), Biker = mk("DEAN", 1.06), Tyler = mk("TANNER");
