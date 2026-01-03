import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Briefcase,
  CheckCircle,
  Star,
  IndianRupee,
  ArrowRight,
} from 'lucide-react';
import { orders, technicians } from '@/lib/data';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export default function TechnicianDashboard() {
  const technician = technicians[0]; // Mock technician
  const technicianOrders = orders.filter(
    (o) => o.technicianId === technician.id
  );
  const newJobs = technicianOrders.filter((o) => o.status === 'Pending');
  const ongoingJobs = technicianOrders.filter(
    (o) => o.status === 'On the way' || o.status === 'In Progress'
  );
  const completedJobs = technicianOrders.filter(
    (o) => o.status === 'Completed'
  );

  const totalEarnings = completedJobs.reduce((sum, order) => sum + order.cost, 0);

  return (
    <div className="container mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Welcome back, {technician.name.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s your dashboard for today.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalEarnings.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Earnings from all completed jobs
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{technician.rating}</div>
            <p className="text-xs text-muted-foreground">
              Based on {technician.reviews} reviews
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{ongoingJobs.length}</div>
            <p className="text-xs text-muted-foreground">
              Jobs currently in progress or on the way
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Jobs</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedJobs.length}</div>
            <p className="text-xs text-muted-foreground">
              Total jobs successfully completed
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>New Job Requests</CardTitle>
            <CardDescription>
              Accept new jobs to start working.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {newJobs.length > 0 ? (
              <ul className="space-y-4">
                {newJobs.map((job) => (
                  <li
                    key={job.id}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold">{job.serviceName}</p>
                      <p className="text-sm text-muted-foreground">
                        Order #{job.id}
                      </p>
                    </div>
                    <Button size="sm">Accept</Button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No new job requests.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ongoing Jobs</CardTitle>
            <CardDescription>
              Jobs you are currently working on.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {ongoingJobs.length > 0 ? (
              <ul className="space-y-4">
                {ongoingJobs.map((job) => (
                  <li
                    key={job.id}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold">{job.serviceName}</p>
                      <div className='flex items-center gap-2'>
                        <p className="text-sm text-muted-foreground">
                          Order #{job.id}
                        </p>
                        <Badge variant="secondary">{job.status}</Badge>
                      </div>
                    </div>
                    <Button asChild variant="outline" size="sm">
                       <Link href={`/booking/${job.id}`}>
                        Track Job <ArrowRight className="ml-2 h-4 w-4" />
                       </Link>
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No ongoing jobs.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
