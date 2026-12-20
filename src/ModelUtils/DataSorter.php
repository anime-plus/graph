<?php
class DataSorter
{
    const MediaMalId = 0;
    const Title = 1;
    const Score = 2;
    const MeanScore = 3;

    public static function sort(&$entries, $sortType)
    {
        if ($sortType === self::MediaMalId)
        {
            usort($entries, fn($a, $b) => strcmp(sprintf('%s%06d', $a->media, $a->mal_id), sprintf('%s%06d', $b->media, $b->mal_id)));

            return;
        }
        elseif ($sortType === self::Title)
        {
            usort($entries, fn($a, $b) => strnatcasecmp($a->title, $b->title));

            return;
        }
        elseif ($sortType === self::Score)
        {
            usort($entries, fn($a, $b) => (($b->score ?? 0) <=> ($a->score ?? 0)) ?: strnatcasecmp($a->title, $b->title));

            return;
        }
        elseif ($sortType === self::MeanScore)
        {
            usort($entries, fn($a, $b) => (($b->meanScore ?? 0) <=> ($a->meanScore ?? 0)) ?: strnatcasecmp($a->title, $b->title));

            return;
        }

        throw new RuntimeException('Bad sort type');
    }
}
