import { Players } from "@rbxts/services";
import ToolController from "./tool";
import CharacterInterface from "shared/abstract/character/character";

const player = Players.LocalPlayer;

function onAdded(character: Model) {
	const humanoid = character.FindFirstChildOfClass("Humanoid");
	const testTool = ToolController.create("TestTool", character);

	if (testTool) {
		testTool.CanBeDropped = false;
		testTool.RequiresHandle = false;
	}

	if (humanoid) {
		humanoid.WalkSpeed = 24;
	}
}

function onRemoved(character: Model) {
	ToolController.destroyAll();
	print(" Character removed: ", character.Name);
}

const Character: CharacterInterface = {
	Initiate: () => {
		const character = player.Character;

		if (character !== undefined) {
			onAdded(character);
		}

		player.CharacterAdded.Connect(onAdded);
		player.CharacterRemoving.Connect(onRemoved);
	},

	Start: () => {},
};
export = Character;
