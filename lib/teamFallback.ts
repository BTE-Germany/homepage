import type { TeamCategory } from "./team";

export type FallbackMember = {
    name: string;
    /** Image URL or a path inside /public (e.g. "/team/max.png"). Optional: a placeholder is used if empty. */
    avatar?: string;
};

// Only used when Discord is not configured, unreachable, or returns no team members.
export const FALLBACK_TEAM: Record<TeamCategory, FallbackMember[]> = {
    manager: [
        // { name: "Example", avatar: "https://example.com/avatar.png" },
        { name: "JanF", avatar: "https://cdn.discordapp.com/avatars/659120970057121813/32dec2aeadd8cc2b226ad4013ca39e9e.png"},
        { name: "ma96", avatar: "https://cdn.discordapp.com/avatars/303101161764945920/edcdaee1974107771003a99b99515e53.png" },
        { name: "Mars_Killer616", avatar: "https://cdn.discordapp.com/avatars/297450790891683840/6e26fcb6e40a1c0c63952a026dc194cb.png"},
        { name: "meyster", avatar: "https://cdn.discordapp.com/avatars/211584062177935361/a_53c7c755392366b209729ac54bb2b98d.gif"},
        { name: "Nachwahl", avatar: "https://cdn.discordapp.com/avatars/258975674168115200/a_20a534c0e5865225096d084937c2f5b2.gif"},
        { name: "Syntaxyou", avatar: "https://cdn.discordapp.com/avatars/260449532750331905/a_77454b19577a839a34fcff4834d4754f.gif"}
    ],
    moderator: [
        { name: "Flitzeluci", avatar: "https://cdn.discordapp.com/avatars/691217301600600114/2ac357cf46ea5beaffa5f2f806c25298.png" },
        { name: "MineFlow_", avatar: "https://cdn.discordapp.com/avatars/487969135339241476/8e26c3a3c11df2c2b8da5ce9ffd793fe.png"}
    ],
    dev: [
        { name: "4004", avatar: "https://cdn.discordapp.com/avatars/474334350482210870/fe18b56872e15cb1b7e8d5d3508765de.png"},
        { name: "BowTieBloke", avatar: "https://cdn.discordapp.com/avatars/601860073693773825/e620a08a3baaaa82d607359f5d5d01b8.png"},
        { name: "JaskerX", avatar: "https://cdn.discordapp.com/avatars/511297223901052949/feddb31a56eb3976e27ac0498f7fd6d6.png"},
        { name: "JuliSophie", avatar: "https://cdn.discordapp.com/avatars/703940533164441640/2fe075ef1c902ed05a1809e822edd633.png"},
        { name: "Lu33Max", avatar: "https://cdn.discordapp.com/avatars/499169300125450241/aab2a5bd6877bea2eea8075ca7361b9c.png"},
        { name: "DatBoiMischa", avatar: "https://cdn.discordapp.com/avatars/804386907244462141/ac7cb59416034dcdecd755d1b9323d1d.png"},
        { name: "realMorgon", avatar: "https://cdn.discordapp.com/avatars/566671533511016505/0357f935730753a47a770d2364adf3dc.png"},
        { name: "nudlsupp", avatar: "https://cdn.discordapp.com/avatars/635411595253776385/4c89083d4d999054e08cd9f3f8633ebf.png"},
        { name: "RaptusBube", avatar: "https://cdn.discordapp.com/avatars/431869659810365458/bfad794ac6a640cb8b9d5c11c00e6054.png"},
        { name: "thereal_elias", avatar: "https://cdn.discordapp.com/avatars/825680192482705428/d629c3ac83a69a4f433c77b5aea710a5.png"},
        { name: "genius_timo", avatar: "https://cdn.discordapp.com/avatars/434730750630166528/8d5e54ae296c4f13e48f91ebd13c4576.png"},
        { name: "BlockseekerHD", avatar: "https://cdn.discordapp.com/avatars/319558955091361802/f2f2816d80bb5ded3997aee5c2fa7122.png"}
    ],
    support: [
        { name: "annaklaus", avatar: "https://cdn.discordapp.com/avatars/725373242226901035/8a4b95282e5b82dc0f0843d3c5b4646a.png"},
        { name: "JoGamer200", avatar: "https://cdn.discordapp.com/avatars/848834578549702666/aa3572b8e2ff51dccfde566c7b42d52a.png"},
        { name: "NslashA", avatar: "https://cdn.discordapp.com/avatars/224573163298619395/4ba54b1177e1ac0b2dca001a94720350.png"},
        { name: "so_smile", avatar: "https://cdn.discordapp.com/avatars/372752508642394126/ac7ad903a765a429edd184f308873d00.png"}
    ],
    plot: [
        { name: "Deponianer", avatar: "https://cdn.discordapp.com/avatars/137984758348120064/01428560600b17d99bc9f5ac8244db08.png"}
    ],
    socialMedia: [
        { name: "___Lucius___", avatar: "https://cdn.discordapp.com/avatars/1192936505451233331/814daa8563f31e80d8ecd0b9316a5992.png"},
        { name: "OhrSager", avatar: "https://cdn.discordapp.com/avatars/465881515176230922/36b1830797e13e23b02bca9c974345c8.png"},
        { name: "Prof_Fox", avatar: "https://cdn.discordapp.com/avatars/336230934888316940/b78e8330835f43680719d86c42c14363.png"},
        { name: "LiveAK100", avatar: "https://cdn.discordapp.com/avatars/1033113156341481544/f99849298942cc596ca5033a6f0faf1a.png"}
    ],
};
