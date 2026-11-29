import {ENV} from "../../theme";
import {BankVault} from "./BankVault";
import {KitchenTable} from "./KitchenTable";
import {Street1929} from "./Street1929";

/** Registry: scene component plus a flat colour used for the scene background and cheap pillars. */
export const ENVIRONMENTS = {
  bankVault: {Scene: BankVault, background: ENV.vault},
  kitchenTable: {Scene: KitchenTable, background: "#C8B89A"},
  street1929: {Scene: Street1929, background: "#D8C49A"},
} as const;

export type EnvironmentName = keyof typeof ENVIRONMENTS;

export {BankVault, KitchenTable, Street1929};