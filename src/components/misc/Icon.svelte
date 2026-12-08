<script lang="ts">
// Build-time icons for Svelte islands. @iconify/svelte fetched every icon from
// api.iconify.design at runtime; these are inlined SVG components from unplugin-icons.
import EosIconsLoading from "~icons/eos-icons/loading";
import GraphicEqRounded from "~icons/material-symbols/graphic-eq-rounded";
import Pause from "~icons/material-symbols/pause";
import PlayArrow from "~icons/material-symbols/play-arrow";
import QueueMusicRounded from "~icons/material-symbols/queue-music-rounded";
import RepeatOneRounded from "~icons/material-symbols/repeat-one-rounded";
import RepeatRounded from "~icons/material-symbols/repeat-rounded";
import Search from "~icons/material-symbols/search";
import ShuffleRounded from "~icons/material-symbols/shuffle-rounded";
import SkipNext from "~icons/material-symbols/skip-next";
import SkipPrevious from "~icons/material-symbols/skip-previous";
import VolumeOffRounded from "~icons/material-symbols/volume-off-rounded";
import VolumeUpRounded from "~icons/material-symbols/volume-up-rounded";

const icons = {
	"eos-icons:loading": EosIconsLoading,
	"material-symbols:graphic-eq-rounded": GraphicEqRounded,
	"material-symbols:pause": Pause,
	"material-symbols:play-arrow": PlayArrow,
	"material-symbols:queue-music-rounded": QueueMusicRounded,
	"material-symbols:repeat-one-rounded": RepeatOneRounded,
	"material-symbols:repeat-rounded": RepeatRounded,
	"material-symbols:search": Search,
	"material-symbols:shuffle-rounded": ShuffleRounded,
	"material-symbols:skip-next": SkipNext,
	"material-symbols:skip-previous": SkipPrevious,
	"material-symbols:volume-off-rounded": VolumeOffRounded,
	"material-symbols:volume-up-rounded": VolumeUpRounded,
};

export type IconName = keyof typeof icons;

let { icon, ...rest }: { icon: IconName; class?: string; style?: string } =
	$props();

const Component = $derived(icons[icon]);
</script>

<Component {...rest} />
