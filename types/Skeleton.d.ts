interface Skeleton {
	Chunks: {
		Get: (name: string) => undefined;
		Boot: (folder: Instance | undefined, priority: [string] | undefined) => void;
		Flags: { Debug: boolean };
	};

	Conduit: {
		Listen: (
			event_name: string,
			callback: (data: unknown, player: Player | undefined) => void,
		) => RBXScriptConnection | undefined;

		Fire: (event_name: string, data: unknown, target_player: Player | undefined) => void;
	};
}

declare const Skeleton: Skeleton;

export = Skeleton;
