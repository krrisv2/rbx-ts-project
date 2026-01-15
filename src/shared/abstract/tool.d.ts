interface ToolController {
	create: (name: string, parent: Instance) => Tool | undefined;
	destroy: (name: string, parent: Instance) => void;
	destroyAll: () => void;
	Start: () => void;
	Initiate: () => void;
}

export = ToolController;
