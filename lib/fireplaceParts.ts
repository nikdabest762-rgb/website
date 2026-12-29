/**
 * Parts of a direct-vent gas fireplace, explained for homeowners.
 * Used by the interactive 3D fireplace on the home page and the city pages.
 * General information only: models differ, so always follow the
 * manufacturer's manual and have a qualified technician do gas work.
 */

export type FireplacePart = {
  id: string;
  name: string;
  /** One line under the name. */
  tagline: string;
  /** What it is and what it does. */
  what: string;
  /** Signs it may need attention. */
  signs: string[];
  /** Short practical note. */
  tip: string;
  /** Service page to link to. */
  link: { href: string; label: string };
};

export const fireplaceParts: FireplacePart[] = [
  {
    id: "pilot",
    name: "Pilot assembly",
    tagline: "The small flame that lights the big one",
    what:
      "The pilot is a small, steady flame next to the main burner. When you turn the fireplace on, gas flows to the burner and the pilot lights it. Older standing-pilot systems keep the pilot burning all the time and use a thermocouple and thermopile, which turn the pilot's heat into a tiny electric signal that tells the valve it is safe to send gas. Newer intermittent-pilot (IPI) systems spark the pilot only when you call for fire, which saves gas.",
    signs: [
      "The pilot won't stay lit, or lights and then goes out",
      "A weak, yellow or lazy pilot flame instead of a crisp blue one",
      "Clicking with no flame on an electronic-ignition unit",
    ],
    tip: "Soot, dust and spider webs commonly block pilot orifices. An annual cleaning keeps it lighting reliably.",
    link: { href: "/fireplace-service-repair", label: "Fireplace service & repair" },
  },
  {
    id: "burner",
    name: "Burner",
    tagline: "Where the flame pattern comes from",
    what:
      "The burner is the tube or pan with rows of small ports that spreads gas into the shape of the flame. Air mixes with the gas at the burner's inlet, and the mix sets the flame's height and color. In a linear fireplace the burner runs the full width; in a traditional unit it sits under the logs.",
    signs: [
      "Uneven flames, or sections of the burner that won't light",
      "Flames that are very tall, very yellow or leave soot on the glass",
      "Delayed ignition with a soft 'whoomp' when the burner lights",
    ],
    tip: "Burner ports and the air shutter need periodic cleaning and adjustment. Don't move or block them yourself.",
    link: { href: "/fireplace-service-repair", label: "Fireplace service & repair" },
  },
  {
    id: "valve",
    name: "Gas valve",
    tagline: "The gatekeeper for the gas",
    what:
      "The gas valve sits in the control compartment under the firebox. It opens only when the safety system confirms the pilot is lit, regulates gas pressure to the burner, and on many models lets you turn the flame height up and down. A separate manual shutoff valve on the gas line lets a technician isolate the fireplace for service.",
    signs: [
      "Smell of gas near the fireplace (leave the house and call your gas utility first)",
      "The pilot lights but the main burner won't come on",
      "Flame height won't change when you adjust it",
    ],
    tip: "Valves are precision safety parts. Adjustment and replacement are jobs for a qualified gas technician only.",
    link: { href: "/fireplace-service-repair", label: "Fireplace service & repair" },
  },
  {
    id: "board",
    name: "Control board",
    tagline: "The fireplace's brain",
    what:
      "On electronic-ignition fireplaces, the control board (often called an ignition or IFC module) runs the start-up sequence. It sparks the pilot, confirms a flame with a sensor, then tells the valve to open the main burner. It also takes signals from the wall switch, thermostat or remote, and powers features like lights and the blower. Most run on household power with a battery backup for outages.",
    signs: [
      "Nothing happens when you press on, or the pilot sparks repeatedly and gives up",
      "The fireplace shuts off by itself after a few seconds or minutes",
      "Flashing status lights or error codes on the module",
    ],
    tip: "Weak backup batteries cause many 'dead' fireplaces. Replace them every year before the cold season.",
    link: { href: "/fireplace-service-repair", label: "Fireplace service & repair" },
  },
  {
    id: "remote",
    name: "Remote & receiver",
    tagline: "On, off, flame height and more from your couch",
    what:
      "The handheld remote talks to a receiver in the control compartment. Depending on the model it turns the fireplace on and off, sets flame height, runs the blower and accent lights, and can work as a thermostat that cycles the fire to hold a room temperature. Some systems also connect to a smartphone app or a wall-mounted control.",
    signs: [
      "The remote works only up close, or not at all",
      "The fireplace turns on or off by itself",
      "Thermostat mode doesn't hold the temperature you set",
    ],
    tip: "Try fresh batteries in both the remote and the receiver first. If the pair has lost its connection, it can usually be re-synced.",
    link: { href: "/gas-fireplace-installation", label: "Gas fireplace installation" },
  },
  {
    id: "media",
    name: "Fire media",
    tagline: "Logs, glass, stones and embers",
    what:
      "Media is what you see in the fire: ceramic-fiber logs, fire glass, river rock, or glowing ember material. Each fireplace is tested and listed with specific media in a specific layout. Placement matters, because media that is moved or crowds the burner can change how the gas burns and cause soot or carbon monoxide.",
    signs: [
      "Black soot on the logs, glass or around the opening",
      "Logs that are cracked, crumbling or out of their positions",
      "Flames impinging on (hitting) the logs much more than they used to",
    ],
    tip: "Use only media approved for your model, placed per the manual. Upgrading media is an easy way to change the look of a fireplace.",
    link: { href: "/gas-fireplace-installation", label: "Gas fireplace installation" },
  },
  {
    id: "vent",
    name: "Vent pipe",
    tagline: "Fresh air in, exhaust out",
    what:
      "Direct-vent gas fireplaces use a sealed pipe-within-a-pipe. The inner pipe carries combustion exhaust outside, and the outer pipe brings outside air in to feed the flame. Because the firebox is sealed behind glass, it never uses your room's air. The pipe can run straight out a wall or up through the roof, with limits on length and the number of turns.",
    signs: [
      "Condensation, rust or white staining at the outside termination cap",
      "Exhaust smell indoors, or a carbon monoxide alarm going off",
      "A blocked or damaged termination cap (nests, debris, snow)",
    ],
    tip: "In the 3D view, orange dots are exhaust rising and blue dots are fresh air coming in. Keep the outside cap clear of plants, snow and nests, and keep working CO alarms in the home.",
    link: { href: "/gas-fireplace-installation", label: "Gas fireplace installation" },
  },
  {
    id: "blower",
    name: "Blower",
    tagline: "Pushes the heat into the room",
    what:
      "The blower is a quiet fan under or behind the firebox. It pulls room air through channels around the hot firebox and pushes the warmed air back out through the louvers, which spreads far more heat into the room. Many blowers turn on automatically once the firebox is warm and have variable speeds.",
    signs: [
      "Grinding, rattling or a louder hum than usual",
      "The blower never turns on, or won't shut off",
      "Much less warm air coming out than before",
    ],
    tip: "Dust and pet hair build up in blowers. Cleaning them during the annual service keeps them quiet and lasting.",
    link: { href: "/fireplace-service-repair", label: "Fireplace service & repair" },
  },
  {
    id: "glass",
    name: "Glass & safety screen",
    tagline: "Seals the fire and protects your family",
    what:
      "The ceramic glass front seals the firebox so the fireplace burns only outside air, and it gets very hot. A mesh safety barrier in front of the glass is required on newer gas fireplaces to protect hands, especially small ones, from burns.",
    signs: [
      "A white or grey film that won't wipe off",
      "Chips, cracks or a gasket that has pulled away",
      "A missing safety screen",
    ],
    tip: "Clean the glass only when cool, with a cleaner made for fireplace glass. Never run the fireplace with cracked glass.",
    link: { href: "/fireplace-service-repair", label: "Fireplace service & repair" },
  },
];

export const getPart = (id: string) => fireplaceParts.find((p) => p.id === id);
