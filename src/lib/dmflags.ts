export interface DMFlag {
  name: string;
  value: number;
  description: string;
}

export const dmflags: DMFlag[] = [
  { name: "DF_NO_HEALTH", value: 1, description: "No health items will spawn." },
  { name: "DF_NO_ITEMS", value: 2, description: "No power-up items will spawn." },
  { name: "DF_WEAPONS_STAY", value: 4, description: "Weapons stay on the ground after being picked up." },
  { name: "DF_NO_FALLING", value: 8, description: "Players take no damage from falling." },
  { name: "DF_INSTANT_ITEMS", value: 16, description: "Power-ups are used instantly upon pickup." },
  { name: "DF_SAME_LEVEL", value: 32, description: "Players respawn with the same health and armor levels." },
  { name: "DF_SKINTEAMS", value: 64, description: "Players are assigned to teams based on their character skin." },
  { name: "DF_MODELTEAMS", value: 128, description: "Players are assigned to teams based on their character model." },
  { name: "DF_NO_FRIENDLY_FIRE", value: 256, description: "Players cannot damage their teammates." },
  { name: "DF_SPAWN_FARTHEST", value: 512, description: "Players respawn at the location farthest from other players." },
  { name: "DF_FORCE_RESPAWN", value: 1024, description: "Players are forced to respawn instantly after death." },
  { name: "DF_NO_ARMOR", value: 2048, description: "No armor items will spawn." },
  { name: "DF_ALLOW_EXIT", value: 4096, description: "Allows players to exit the level." },
  { name: "DF_INFINITE_AMMO", value: 8192, description: "Players have infinite ammunition for all weapons." },
  { name: "DF_QUAD_DROP", value: 16384, description: "Players drop the Quad Damage power-up upon death if they were carrying it." },
  { name: "DF_FIXED_FOV", value: 32768, description: "Forces a fixed Field of View for all players." },
  { name: "DF_NO_TEAM_SWITCH", value: 65536, description: "Players cannot switch teams during a match." },
  { name: "DF_NO_GIB", value: 131072, description: "Disables gibbing (players exploding into pieces on death)." },
  { name: "DF_NO_KILLMESSAGE", value: 262144, description: "Disables on-screen kill messages." },
  { name: "DF_NO_HEADSHOTS", value: 524288, description: "Disables headshots (typically a mod feature)." },
];
